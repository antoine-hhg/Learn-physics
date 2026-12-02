import docCss from "../doc.css?raw";

function b64FromBytes(bytes: Uint8Array): string {
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function wrap76(s: string): string {
  return s.replace(/(.{76})/g, "$1\r\n");
}

function svgToPng(svg: SVGElement): Promise<{ data: string; w: number; h: number }> {
  return new Promise((resolve, reject) => {
    const w = Number(svg.getAttribute("width")) || 700;
    const h = Number(svg.getAttribute("height")) || 400;
    svg.removeAttribute("style");
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const src = new XMLSerializer().serializeToString(svg);
    const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(src);
    const img = new Image();
    img.onload = () => {
      const scale = 2.5;
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas nicht verfügbar"));
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve({ data: canvas.toDataURL("image/png").split(",")[1], w, h });
    };
    img.onerror = () => reject(new Error("SVG konnte nicht umgewandelt werden"));
    img.src = url;
  });
}

export async function exportWord(root: HTMLElement, withSolutions: boolean, fileName: string) {
  const clone = root.cloneNode(true) as HTMLElement;
  clone.querySelectorAll(".no-export").forEach((n) => n.remove());
  if (!withSolutions) clone.querySelectorAll(".solutions").forEach((n) => n.remove());
  clone.querySelectorAll(".toc a").forEach((a) => {
    const span = document.createElement("span");
    span.textContent = a.textContent;
    a.replaceWith(span);
  });

  const images: { loc: string; data: string }[] = [];
  const svgs = Array.from(clone.querySelectorAll("svg"));
  let n = 0;
  for (const svg of svgs) {
    n++;
    const { data, w, h } = await svgToPng(svg as unknown as SVGElement);
    const loc = `file:///C:/physik/abbildung${String(n).padStart(2, "0")}.png`;
    images.push({ loc, data });
    const maxW = 610;
    const tw = Math.min(w, maxW);
    const th = Math.round((h * tw) / w);
    const img = document.createElement("img");
    img.setAttribute("src", loc);
    img.setAttribute("width", String(tw));
    img.setAttribute("height", String(th));
    img.setAttribute("alt", svg.getAttribute("aria-label") || "Abbildung");
    svg.replaceWith(img);
  }
  clone.querySelectorAll(".fig").forEach((f) => f.setAttribute("align", "center"));

  const html =
    `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">` +
    `<head><meta charset="utf-8"><title>Physik Lernskript</title>` +
    `<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->` +
    `<style>@page Section1 { size: 21.0cm 29.7cm; margin: 2.2cm 2.2cm 2.2cm 2.2cm; } div.Section1 { page: Section1; }\n${docCss}</style></head>` +
    `<body><div class="Section1">${clone.outerHTML}</div></body></html>`;

  const boundary = "----=_NextPart_01DA0000.PHYSIK";
  const enc = new TextEncoder();
  let mht = `MIME-Version: 1.0\r\nContent-Type: multipart/related; boundary="${boundary}"; type="text/html"\r\n\r\n`;
  mht += `--${boundary}\r\nContent-Type: text/html; charset="utf-8"\r\nContent-Transfer-Encoding: base64\r\nContent-Location: file:///C:/physik/dokument.htm\r\n\r\n${wrap76(b64FromBytes(enc.encode(html)))}\r\n\r\n`;
  for (const im of images) {
    mht += `--${boundary}\r\nContent-Type: image/png\r\nContent-Transfer-Encoding: base64\r\nContent-Location: ${im.loc}\r\n\r\n${wrap76(im.data)}\r\n\r\n`;
  }
  mht += `--${boundary}--\r\n`;

  const blob = new Blob([mht], { type: "application/msword" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
