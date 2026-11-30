import { Fragment, type ReactNode } from "react";

// Renders a line of editable content. Editors can use three marks:
//   *text*    highlighted text (gets the `accent` classes; italic when none)
//   **text**  bold text
//   new line  line break
export default function Rich({
  text,
  accent,
}: {
  text: string;
  accent?: string;
}) {
  const lines = (text ?? "").split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {marks(line, accent)}
        </Fragment>
      ))}
    </>
  );
}

function marks(line: string, accent?: string): ReactNode[] {
  return line
    .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/)
    .filter(Boolean)
    .map((part, i) => {
      if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
        const inner = part.slice(1, -1);
        return accent ? (
          <span key={i} className={accent}>
            {inner}
          </span>
        ) : (
          <em key={i}>{inner}</em>
        );
      }
      return part;
    });
}
