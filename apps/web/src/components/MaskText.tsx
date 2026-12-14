interface MaskTextProps {
  as?: "h1" | "h2" | "h3" | "p" | "span";
  balance?: boolean;
  className?: string;
  lines: string[];
}

export function MaskText({
  lines,
  as: Tag = "p",
  className = "",
  balance = false,
}: MaskTextProps) {
  if (balance) {
    return <Tag className={`text-balance ${className}`}>{lines.join(" ")}</Tag>;
  }

  return (
    <Tag className={className}>
      {lines.map((line) => (
        <span className="block" key={line}>
          {line}
        </span>
      ))}
    </Tag>
  );
}
