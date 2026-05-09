"use client";

import { useState } from "react";
import { Copy, Download } from "lucide-react";

export default function DocActions({ markdownContent, title }) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownContent);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch (error) {
      console.error("Error al copiar el markdown:", error);
      alert("No se pudo copiar el contenido.");
    }
  };

  const cleanFileName = (name) => {
    return name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");
  };

  const addWrappedText = (doc, text, x, y, options = {}) => {
    const {
      fontSize = 11,
      color = [60, 60, 60],
      fontStyle = "normal",
      maxWidth = 170,
      lineHeight = 6,
    } = options;

    doc.setFont("helvetica", fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);

    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, x, y);

    return y + lines.length * lineHeight;
  };

  const checkPageBreak = (doc, y, marginBottom = 260) => {
    if (y > marginBottom) {
      doc.addPage();
      return 20;
    }

    return y;
  };

  const parseTable = (lines, startIndex) => {
    const tableLines = [];
    let index = startIndex;

    while (index < lines.length && lines[index].trim().includes("|")) {
      tableLines.push(lines[index].trim());
      index++;
    }

    if (tableLines.length < 2) {
      return null;
    }

    const header = tableLines[0]
      .split("|")
      .map((cell) => cell.trim())
      .filter(Boolean);

    const body = tableLines
      .slice(2)
      .map((row) =>
        row
          .split("|")
          .map((cell) => cell.trim())
          .filter(Boolean)
      )
      .filter((row) => row.length > 0);

    return {
      header,
      body,
      nextIndex: index,
    };
  };

  const addCodeBlock = (doc, codeText, x, y, maxWidth) => {
    const lineHeight = 5;
    const padding = 4;
    const fontSize = 9;

    doc.setFont("courier", "normal");
    doc.setFontSize(fontSize);

    const rawLines = codeText.split("\n");

    const wrappedLines = rawLines.flatMap((line) => {
      if (!line.trim()) return [" "];

      return doc.splitTextToSize(line, maxWidth - padding * 2);
    });

    let currentY = y;

    if (currentY > 245) {
      doc.addPage();
      currentY = 20;
    }

    const blockHeight = wrappedLines.length * lineHeight + padding * 2;

    doc.setFillColor(245, 245, 245);
    doc.roundedRect(x, currentY, maxWidth, blockHeight, 2, 2, "F");

    doc.setDrawColor(210, 210, 210);
    doc.roundedRect(x, currentY, maxWidth, blockHeight, 2, 2, "S");

    doc.setTextColor(25, 25, 25);

    let codeY = currentY + padding + 4;

    wrappedLines.forEach((line) => {
      if (codeY > 260) {
        doc.addPage();
        currentY = 20;
        codeY = 28;

        doc.setFillColor(245, 245, 245);
        doc.roundedRect(x, 20, maxWidth, 240, 2, 2, "F");

        doc.setDrawColor(210, 210, 210);
        doc.roundedRect(x, 20, maxWidth, 240, 2, 2, "S");

        doc.setTextColor(25, 25, 25);
        doc.setFont("courier", "normal");
        doc.setFontSize(fontSize);
      }

      doc.text(String(line), x + padding, codeY);
      codeY += lineHeight;
    });

    return codeY + 6;
  };

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);

      const jsPdfModule = await import("jspdf");
      const autoTableModule = await import("jspdf-autotable");

      const jsPDF = jsPdfModule.jsPDF;
      const autoTable =
        autoTableModule.default || autoTableModule.autoTable || autoTableModule;

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "letter",
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const marginX = 20;
      const maxWidth = pageWidth - marginX * 2;

      let y = 22;

      doc.setFillColor(5, 5, 5);
      doc.rect(0, 0, pageWidth, 16, "F");

      doc.setTextColor(249, 115, 22);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text("Kyros Docs", marginX, 10);

      y = addWrappedText(doc, title, marginX, y, {
        fontSize: 22,
        color: [10, 10, 10],
        fontStyle: "bold",
        maxWidth,
        lineHeight: 9,
      });

      y += 4;

      doc.setDrawColor(249, 115, 22);
      doc.line(marginX, y, pageWidth - marginX, y);

      y += 10;

      const lines = markdownContent.replace(/\r\n/g, "\n").split("\n");

      let inCodeBlock = false;
      let codeBuffer = [];

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();

        const isCodeFence = /^```/.test(trimmed);

        if (isCodeFence) {
          if (!inCodeBlock) {
            inCodeBlock = true;
            codeBuffer = [];
          } else {
            inCodeBlock = false;

            y = checkPageBreak(doc, y);
            y = addCodeBlock(doc, codeBuffer.join("\n") || " ", marginX, y, maxWidth);
          }

          continue;
        }

        if (inCodeBlock) {
          codeBuffer.push(line);
          continue;
        }

        y = checkPageBreak(doc, y);

        if (!trimmed) {
          y += 4;
          continue;
        }

        if (
          trimmed.includes("|") &&
          i + 1 < lines.length &&
          lines[i + 1].includes("---")
        ) {
          const table = parseTable(lines, i);

          if (table) {
            autoTable(doc, {
              startY: y,
              head: [table.header],
              body: table.body,
              theme: "grid",
              styles: {
                font: "helvetica",
                fontSize: 9,
                cellPadding: 3,
                textColor: [50, 50, 50],
                lineColor: [220, 220, 220],
              },
              headStyles: {
                fillColor: [249, 115, 22],
                textColor: [0, 0, 0],
                fontStyle: "bold",
              },
              margin: {
                left: marginX,
                right: marginX,
              },
            });

            y = doc.lastAutoTable.finalY + 10;
            i = table.nextIndex - 1;
            continue;
          }
        }

        if (trimmed.startsWith("# ")) {
          y = addWrappedText(doc, trimmed.replace("# ", ""), marginX, y, {
            fontSize: 20,
            color: [10, 10, 10],
            fontStyle: "bold",
            maxWidth,
            lineHeight: 8,
          });

          y += 4;
          continue;
        }

        if (trimmed.startsWith("## ")) {
          y += 4;

          y = addWrappedText(doc, trimmed.replace("## ", ""), marginX, y, {
            fontSize: 16,
            color: [249, 115, 22],
            fontStyle: "bold",
            maxWidth,
            lineHeight: 7,
          });

          y += 3;
          continue;
        }

        if (trimmed.startsWith("### ")) {
          y += 3;

          y = addWrappedText(doc, trimmed.replace("### ", ""), marginX, y, {
            fontSize: 13,
            color: [20, 20, 20],
            fontStyle: "bold",
            maxWidth,
            lineHeight: 6,
          });

          y += 2;
          continue;
        }

        if (trimmed.startsWith("- ")) {
          y = addWrappedText(doc, `• ${trimmed.replace("- ", "")}`, marginX + 4, y, {
            fontSize: 11,
            color: [60, 60, 60],
            maxWidth: maxWidth - 4,
            lineHeight: 6,
          });

          y += 1;
          continue;
        }

        if (/^\d+\.\s/.test(trimmed)) {
          y = addWrappedText(doc, trimmed, marginX + 4, y, {
            fontSize: 11,
            color: [60, 60, 60],
            maxWidth: maxWidth - 4,
            lineHeight: 6,
          });

          y += 1;
          continue;
        }

        if (trimmed.startsWith(">")) {
          doc.setDrawColor(249, 115, 22);
          doc.line(marginX, y - 2, marginX, y + 8);

          y = addWrappedText(doc, trimmed.replace(/^>\s?/, ""), marginX + 5, y, {
            fontSize: 11,
            color: [80, 80, 80],
            fontStyle: "italic",
            maxWidth: maxWidth - 5,
            lineHeight: 6,
          });

          y += 3;
          continue;
        }

        const cleanLine = trimmed
          .replace(/\*\*(.*?)\*\*/g, "$1")
          .replace(/\*(.*?)\*/g, "$1")
          .replace(/`(.*?)`/g, "$1")
          .replace(/\[(.*?)\]\((.*?)\)/g, "$1");

        y = addWrappedText(doc, cleanLine, marginX, y, {
          fontSize: 11,
          color: [60, 60, 60],
          maxWidth,
          lineHeight: 6,
        });

        y += 2;
      }

      if (inCodeBlock && codeBuffer.length > 0) {
        y = checkPageBreak(doc, y);
        y = addCodeBlock(doc, codeBuffer.join("\n"), marginX, y, maxWidth);
      }

      const pageCount = doc.internal.getNumberOfPages();

      for (let page = 1; page <= pageCount; page++) {
        doc.setPage(page);

        doc.setFontSize(9);
        doc.setTextColor(130, 130, 130);
        doc.text(`Página ${page} de ${pageCount}`, pageWidth - marginX, 270, {
          align: "right",
        });
      }

      doc.save(`${cleanFileName(title)}.pdf`);
    } catch (error) {
      console.error("Error al generar el PDF:", error);
      alert("Ocurrió un error al generar el PDF. Revisa la consola.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleCopyMarkdown}
        className="inline-flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-2 text-sm font-medium text-neutral-200 transition hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-300"
      >
        <Copy size={16} />
        {copied ? "Markdown copiado" : "Copiar Markdown"}
      </button>

      <button
        type="button"
        onClick={handleDownloadPdf}
        disabled={downloading}
        className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Download size={16} />
        {downloading ? "Generando PDF..." : "Descargar PDF"}
      </button>
    </div>
  );
}