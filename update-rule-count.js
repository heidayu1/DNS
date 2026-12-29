const fs = require("node:fs");
const path = require("node:path");

const blocklistDirectory = path.join(__dirname, "blocklist");
const blocklistFiles = [
  "fusion.txt",
  "iblockads.txt",
  "mostbigtech.txt",
];

const isComment = line => /^(?:!|#|\/\/)/.test(line.trim());

for (const fileName of blocklistFiles) {
  const filePath = path.join(blocklistDirectory, fileName);
  const content = fs.readFileSync(filePath, "utf8");
  const newline = content.includes("\r\n") ? "\r\n" : "\n";
  const hasTrailingNewline = /(?:\r\n|\n)$/.test(content);
  const lines = content.split(/\r?\n/);

  if (hasTrailingNewline) {
    lines.pop();
  }

  const ruleCount = lines.filter(line => {
    const trimmedLine = line.trim();
    return trimmedLine && !isComment(trimmedLine);
  }).length;
  const firstRuleIndex = lines.findIndex(line => {
    const trimmedLine = line.trim();
    return trimmedLine && !isComment(trimmedLine);
  });
  const headerEnd = firstRuleIndex === -1 ? lines.length : firstRuleIndex;
  const header = lines.slice(0, headerEnd);
  const rules = lines.slice(headerEnd);
  const countLine = `! Rules count: ${ruleCount}`;

  for (let index = header.length - 1; index >= 0; index--) {
    if (/^!\s*Rules count\s*:/i.test(header[index])) {
      header.splice(index, 1);
    }
  }

  const compilerIndex = header.findIndex(line => /^!\s*Compiled by\b/i.test(line));
  let insertIndex = compilerIndex === -1 ? 0 : compilerIndex + 1;
  if (header[insertIndex] && /^!\s*$/.test(header[insertIndex])) {
    insertIndex++;
  }
  header.splice(insertIndex, 0, countLine);

  let contentStart = insertIndex + 1;
  while (contentStart < header.length &&
    (!header[contentStart].trim() || /^!\s*$/.test(header[contentStart]))) {
    contentStart++;
  }
  header.splice(insertIndex + 1, contentStart - insertIndex - 1, "!");

  const outputLines = [...header, ...rules];
  const countIndex = outputLines.findIndex(line => /^!\s*Rules count\s*:/i.test(line));
  const separatorIndex = /^!\s*$/.test(outputLines[countIndex + 1])
    ? countIndex + 2
    : countIndex + 1;
  if (outputLines[separatorIndex] === "") {
    outputLines.splice(separatorIndex, 1);
  }

  const updatedContent = outputLines.join(newline) +
    (hasTrailingNewline ? newline : "");
  fs.writeFileSync(filePath, updatedContent, "utf8");
  console.log(`${fileName}: ${ruleCount} rules`);
}
