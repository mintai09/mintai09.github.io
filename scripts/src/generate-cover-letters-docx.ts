import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from "docx";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(process.cwd(), "..", "docs", "자기소개서_맞춤");
const files = readdirSync(dir).filter((f) => f.endsWith(".md"));

for (const file of files) {
  const md = readFileSync(join(dir, file), "utf-8");
  const children: Paragraph[] = [];
  for (const line of md.split("\n")) {
    const t = line.trim();
    if (!t) continue;
    if (t.startsWith("## ")) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 360, after: 160 },
          children: [new TextRun({ text: t.slice(3), bold: true, size: 26, font: "Malgun Gothic" })],
        }),
      );
    } else if (t.startsWith("# ")) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
          spacing: { after: 300 },
          children: [new TextRun({ text: t.slice(2), bold: true, size: 32, font: "Malgun Gothic" })],
        }),
      );
    } else {
      children.push(
        new Paragraph({
          spacing: { after: 200, line: 340 },
          children: [new TextRun({ text: t, size: 21, font: "Malgun Gothic" })],
        }),
      );
    }
  }
  const doc = new Document({ sections: [{ children }] });
  const out = join(dir, file.replace(/\.md$/, ".docx"));
  Packer.toBuffer(doc).then((buf) => {
    writeFileSync(out, buf);
    console.log("wrote", out);
  });
}
