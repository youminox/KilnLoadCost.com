export default function SplitHeading({
  text,
  as: Tag = "h1",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag className={`split ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} style={{ ["--i" as string]: idx }}>
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
