export function parseIssueForm(body, labels) {
  const fields = {};
  const normalizedBody = body.replace(/\r\n?/gu, "\n");

  for (let index = 0; index < labels.length; index += 1) {
    const label = labels[index];
    const marker = `### ${label}\n`;
    const markerStart = normalizedBody.indexOf(marker);
    if (markerStart === -1) {
      fields[label] = "";
      continue;
    }

    const contentStart = markerStart + marker.length;
    const nextStarts = labels
      .slice(index + 1)
      .map((nextLabel) => normalizedBody.indexOf(`\n### ${nextLabel}\n`, contentStart))
      .filter((position) => position >= 0);
    const contentEnd = nextStarts.length ? Math.min(...nextStarts) : normalizedBody.length;
    fields[label] = normalizedBody.slice(contentStart, contentEnd).trim();
  }

  return fields;
}

export function normalizeIssueFormValue(value) {
  return value === "_No response_" ? "" : value;
}

export function normalizeAssignmentChoice(rawValue, assignments = []) {
  const trimmed = normalizeIssueFormValue(String(rawValue ?? "")).trim();
  if (!trimmed) {
    return "";
  }

  const rubyHashMatch = /"value"\s*=>\s*"([^"]+)"/u.exec(trimmed);
  if (rubyHashMatch) {
    return rubyHashMatch[1].trim();
  }

  const parenMatch = /\(([a-z0-9]+(?:-[a-z0-9]+)*)\)\s*$/u.exec(trimmed);
  if (parenMatch) {
    return parenMatch[1];
  }

  const byTitle = assignments.find(
    (item) => item.id === trimmed || item.title === trimmed,
  );
  if (byTitle) {
    return byTitle.id;
  }

  return trimmed;
}

export function cleanSubmittedMarkdownBody(rawValue) {
  let text = normalizeIssueFormValue(String(rawValue ?? "")).trim();

  const fenceMatch = /^(`{3,})(?:markdown|md)?[ \t]*\r?\n([\s\S]*?)\r?\n\1$/iu.exec(text);
  if (fenceMatch) {
    text = fenceMatch[2].trim();
  }

  const frontMatterMatch = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/u.exec(text);
  if (
    frontMatterMatch
    && /^(?:assignment|github|studentId|studentName|title|submittedAt)\s*:/mu.test(
      frontMatterMatch[1],
    )
  ) {
    text = frontMatterMatch[2].trim();
  }

  return text;
}

