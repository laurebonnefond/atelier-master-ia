/* Python (Pyodide) dans un worker : la page reste fluide pendant le chargement et l'exécution */
const base = new URL('py/', self.location.href).href;
importScripts(base + 'pyodide.js');
let pyP = null;
const loaded = new Set();
const init = () => pyP || (pyP = loadPyodide({ indexURL: base }));
self.onmessage = async (e) => {
  const { id, kind, need = [], pre = '', code = '' } = e.data;
  try {
    const py = await init();
    if (kind === 'init') { postMessage({ id, ready: true }); return; }
    const miss = need.filter((n) => !loaded.has(n));
    if (miss.length) {
      postMessage({ id, status: 'Chargement de ' + miss.join(', ') + '…' });
      await py.loadPackage(miss);
      miss.forEach((n) => loaded.add(n));
    }
    postMessage({ id, status: 'Exécution…', running: true });
    const out = [];
    py.setStdout({ batched: (s) => out.push(s) });
    py.setStderr({ batched: () => {} });
    const g = py.globals.get('dict')();
    try {
      py.runPython(pre, { globals: g });
      py.runPython(code, { globals: g });
      postMessage({ id, done: true, ok: true, out: out.join('\n') });
    } catch (err) {
      const m = String(err.message || err).split('\n').filter(Boolean);
      postMessage({ id, done: true, ok: false, out: (out.join('\n') + '\n' + m.slice(-3).join('\n')).trim() });
    } finally { g.destroy(); }
  } catch (err) {
    postMessage({ id, done: true, fatal: String(err && err.message || err) });
  }
};
