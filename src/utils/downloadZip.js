import JSZip from 'jszip';

export async function downloadZip(files, name = 'kurdish-code-project') {
  if (!Array.isArray(files) || files.length === 0) {
    throw new Error('ناتوانرێت ZIP دروست بکرێت؛ پڕۆژەکە هیچ فایلێکی تێدا نییە.');
  }

  const zip = new JSZip();
  files.forEach((f) => zip.file(f.name, f.content));
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name + '.zip';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
