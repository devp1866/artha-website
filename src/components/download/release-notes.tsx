import type { ReactNode } from "react";

function renderInlineMarkdown(text: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${match.index}-${token.length}`;

    if (token.startsWith("**") && token.endsWith("**")) {
      tokens.push(
        <strong key={key} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      tokens.push(
        <code
          key={key}
          className="px-1.5 py-0.5 rounded bg-muted text-foreground font-mono text-xs"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
      if (linkMatch) {
        tokens.push(
          <a
            key={key}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline break-all"
          >
            {linkMatch[1]}
          </a>
        );
      } else {
        tokens.push(token);
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens;
}

interface ReleaseNotesProps {
  markdown: string;
}

export function ReleaseNotes({ markdown }: ReleaseNotesProps) {
  const lines = markdown.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];
  let listType: "ul" | "ol" | null = null;

  const flushList = (keySuffix: number) => {
    if (listItems.length === 0 || !listType) return;

    if (listType === "ol") {
      blocks.push(
        <ol
          key={`list-${keySuffix}`}
          className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-muted-foreground"
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <ul
          key={`list-${keySuffix}`}
          className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-muted-foreground"
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }

    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushList(index);
      return;
    }

    if (line.startsWith("### ")) {
      flushList(index);
      blocks.push(
        <h4
          key={`h4-${index}`}
          className="text-base font-semibold text-foreground pt-2"
        >
          {renderInlineMarkdown(line.slice(4))}
        </h4>
      );
      return;
    }

    if (line.startsWith("## ") || line.startsWith("# ")) {
      flushList(index);
      const headingText = line.replace(/^#{1,2}\s+/, "");
      blocks.push(
        <h3
          key={`h3-${index}`}
          className="text-lg font-bold text-foreground pt-2"
        >
          {renderInlineMarkdown(headingText)}
        </h3>
      );
      return;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      if (listType === "ol") flushList(index);
      listType = "ul";
      listItems.push(line.slice(2));
      return;
    }

    const orderedMatch = line.match(/^\d+\.\s+(.*)$/);
    if (orderedMatch) {
      if (listType === "ul") flushList(index);
      listType = "ol";
      listItems.push(orderedMatch[1]);
      return;
    }

    flushList(index);
    blocks.push(
      <p
        key={`p-${index}`}
        className="text-sm sm:text-base text-muted-foreground leading-relaxed"
      >
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList(lines.length);

  return <div className="space-y-3">{blocks}</div>;
}
