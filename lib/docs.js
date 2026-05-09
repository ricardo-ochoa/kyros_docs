import fs from "fs";
import path from "path";

const docsDirectory = path.join(process.cwd(), "content", "docs");

export function getAllDocs() {
  const files = fs.readdirSync(docsDirectory);

  return files
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const filePath = path.join(docsDirectory, file);
      const content = fs.readFileSync(filePath, "utf8");

      const titleMatch = content.match(/^#\s+(.*)/);
      const title = titleMatch ? titleMatch[1] : slug;

      return {
        slug,
        title,
      };
    });
}

export function getDocBySlug(slug) {
  const filePath = path.join(docsDirectory, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const content = fs.readFileSync(filePath, "utf8");
  const titleMatch = content.match(/^#\s+(.*)/);
  const title = titleMatch ? titleMatch[1] : slug;

  return {
    slug,
    title,
    content,
  };
}