// nc-recorder.jsx
// In-page video recorder. Captures the tab's visuals via getDisplayMedia and
// mixes the film's OWN audio (the <audio> elements, routed through a WebAudio
// graph) directly into the recording — so audio is always present and synced,
// regardless of the "share tab audio" checkbox. Outputs MP4 where the browser
// supports it, else WebM. Fully client-side; no install.

let _audioWired = false;
let _audioCtx = null;
let _streamDest = null;

// route every <audio> through one AudioContext -> {speakers, recording-dest}.
// createMediaElementSource is one-shot per element, so we do it once and keep it.
async function ensureAudioGraph() {
  if (_audioWired) { try { await _audioCtx.resume(); } catch {} return _streamDest; }
  const Ctx = window.AudioContext || window.webkitAudioContext;
  _audioCtx = new Ctx();
  await _audioCtx.resume();
  _streamDest = _audioCtx.createMediaStreamDestination();
  const els = Array.from(document.querySelectorAll('audio'));
  els.forEach(el => {
    try {
      const src = _audioCtx.createMediaElementSource(el);
      src.connect(_audioCtx.destination); // keep speakers working
      src.connect(_streamDest);           // feed the recording
    } catch (e) { /* already connected — ignore */ }
  });
  _audioWired = true;
  return _streamDest;
}

function pickMime() {
  const types = [
    // avc3 keeps a stable codec description if resolution shifts mid-capture
    'video/mp4;codecs=avc3.640029,mp4a.40.2',
    'video/mp4;codecs=avc3.42E01E,mp4a.40.2',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
  ];
  for (const t of types) {
    if (window.MediaRecorder && MediaRecorder.isTypeSupported(t)) return t;
  }
  return '';
}

// Main entry. Resolves with { ok, ext } or { ok:false, error }.
async function recordFilm({ durationMs, resetAndPlay, onState }) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
    return { ok:false, error:'Screen capture isn’t available in this browser. Use Chrome or Edge.' };
  }
  let disp;
  try {
    // request the audio graph FIRST (must be inside the user gesture)
    const streamDest = await ensureAudioGraph();
    disp = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: 60, width: { ideal: 1920 }, height: { ideal: 1080 } },
      audio: false,
      // hint Chrome to pre-select the current tab
      preferCurrentTab: true,
      selfBrowserSurface: 'include',
      surfaceSwitching: 'exclude',
      monitorTypeSurfaces: 'include',
    });

    const combined = new MediaStream([
      ...disp.getVideoTracks(),
      ...streamDest.stream.getAudioTracks(),
    ]);

    const mimeType = pickMime();
    const rec = new MediaRecorder(combined, {
      mimeType: mimeType || undefined,
      videoBitsPerSecond: 16_000_000,
      audioBitsPerSecond: 256_000,
    });
    const chunks = [];
    const done = new Promise((resolve) => {
      rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        disp.getTracks().forEach(t => t.stop());
        const base = (mimeType.split(';')[0]) || 'video/webm';
        const ext = base.includes('mp4') ? 'mp4' : 'webm';
        const blob = new Blob(chunks, { type: base });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'Natural Currency Film.' + ext;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 8000);
        resolve({ ok:true, ext });
      };
    });

    // if the user clicks the browser's "Stop sharing", end gracefully
    disp.getVideoTracks()[0].addEventListener('ended', () => {
      if (rec.state !== 'inactive') rec.stop();
    });

    onState && onState('recording');
    rec.start();
    // small beat so the first frame is clean, then run the film from 0
    await new Promise(r => setTimeout(r, 350));
    resetAndPlay();

    // auto-stop at the end of the film
    setTimeout(() => { if (rec.state !== 'inactive') rec.stop(); }, durationMs + 600);

    return await done;
  } catch (e) {
    if (disp) disp.getTracks().forEach(t => t.stop());
    onState && onState('idle');
    const msg = (e && e.name === 'NotAllowedError')
      ? 'Capture was cancelled. Pick “This Tab” (or your screen) and allow it.'
      : (e && e.message) || 'Recording failed.';
    return { ok:false, error: msg };
  }
}

Object.assign(window, { recordFilm });
