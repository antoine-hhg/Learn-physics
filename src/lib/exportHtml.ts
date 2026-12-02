import docCss from "../doc.css?raw";

const PAGE_CSS = `
html, body { background: #ffffff; margin: 0; }
.toolbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: #ffffff;
  border-bottom: 1px solid #c8c8c8;
  font-family: Calibri, Carlito, "Segoe UI", Arial, sans-serif;
  font-size: 14px;
}
.toolbar-inner {
  max-width: 900px;
  margin: 0 auto;
  padding: 8px 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
}
.toolbar .name {
  font-weight: 700;
  color: #1f3864;
  margin-right: auto;
}
.tb-btn {
  border: 1px solid #2f5496;
  background: #2f5496;
  color: #ffffff;
  padding: 6px 14px;
  font-size: 14px;
  cursor: pointer;
  font-family: inherit;
}
.tb-btn:hover { background: #1f3864; }
.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 36px 56px 80px 56px;
}
@media (max-width: 700px) {
  .page { padding: 20px 16px 60px 16px; }
}
@media print {
  .toolbar { display: none; }
  .page { max-width: none; padding: 0; }
  @page { size: A4; margin: 20mm; }
}
`;

export function exportSingleHtml(root: HTMLElement, fileName = "index.html") {
  const clone = root.cloneNode(true) as HTMLElement;
  clone.querySelectorAll(".no-export").forEach((n) => n.remove());

  const html = `<!doctype html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Physik Lernskript: Elektromagnetismus, Elektromotor und Halbleiter</title>
  <style>
${PAGE_CSS}
${docCss}
  </style>
</head>
<body>
  <div class="toolbar">
    <div class="toolbar-inner">
      <span class="name">Physik Lernskript</span>
      <button class="tb-btn" onclick="window.print()">Drucken / PDF</button>
    </div>
  </div>
  <div class="page">
    ${clone.outerHTML}
  </div>
</body>
</html>
`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
