// Python لەناو براوزەر بە Pyodide (WebAssembly) لەناو Web Worker — UI ڕاناگیرێت و دەتوانرێت بوەستێنرێت.
function workerMain() {
  importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
  let py = null;
  let lines = [];
  const ready = loadPyodide().then((p) => { py = p; });
  onmessage = async (e) => {
    const { files, entry, input } = e.data;
    try {
      await ready;
      postMessage({ t: 'ready' });
      lines = input ? input.split('\n') : [];
      py.setStdout({ batched: (s) => postMessage({ t: 'out', s }) });
      py.setStderr({ batched: (s) => postMessage({ t: 'err', s }) });
      py.setStdin({ stdin: () => (lines.length ? lines.shift() : undefined) });
      for (const f of files) py.FS.writeFile('/home/pyodide/' + f.name, f.content);
      await py.loadPackagesFromImports(files.map((f) => f.content).join('\n'));
      py.globals.set('__cfg', JSON.stringify({ entry, mods: files.map((f) => f.name.replace(/\.py$/, '')) }));
      await py.runPythonAsync([
        'import json, sys, runpy',
        'c = json.loads(__cfg)',
        'for n in c["mods"]:',
        '    sys.modules.pop(n, None)',
        'runpy.run_path("/home/pyodide/" + c["entry"], run_name="__main__")',
      ].join('\n'));
      postMessage({ t: 'done', ok: true });
    } catch (err) {
      postMessage({ t: 'err', s: String((err && err.message) || err) });
      postMessage({ t: 'done', ok: false });
    }
  };
}

export function createPyRunner() {
  let w = null;
  let cb = null;
  const kill = () => { w?.terminate(); w = null; };
  return {
    run(files, entry, input, on) {
      cb = on;
      if (!w) {
        const url = URL.createObjectURL(new Blob(['(' + workerMain.toString() + ')()'], { type: 'text/javascript' }));
        w = new Worker(url);
        w.onmessage = (e) => cb?.(e.data);
        w.onerror = () => { cb?.({ t: 'err', s: 'نەتوانرا Python بار بکرێت. ئینتەرنێتەکەت بپشکنە (یەکەمجار پێویستی پێیەتی).' }); cb?.({ t: 'done', ok: false }); kill(); };
      }
      w.postMessage({ files, entry, input });
    },
    stop() { kill(); cb?.({ t: 'stopped' }); },
    dispose() { cb = null; kill(); },
  };
}
