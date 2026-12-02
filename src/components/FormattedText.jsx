import Link from 'next/link';

export default function FormattedText({ text }) {
  if (!text) return null;

  // Regex to match [text](url) or **bold**
  const regex = /(\[.*?\]\(.*?\)|\*\*.*?\*\*)/g;
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;

        // Check for link [text](url)
        const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
        if (linkMatch) {
          const [, linkText, linkUrl] = linkMatch;
          return (
            <Link
              key={index}
              href={linkUrl}
              style={{ color: 'var(--color-primary-dark)', textDecoration: 'underline', fontWeight: 600 }}
            >
              {linkText}
            </Link>
          );
        }

        // Check for bold **text**
        const boldMatch = part.match(/^\*\*(.*?)\*\*$/);
        if (boldMatch) {
          return <strong key={index}>{boldMatch[1]}</strong>;
        }

        return <span key={index}>{part}</span>;
      })}
    </>
  );
}
