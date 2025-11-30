export const parseLinksMultiline = (lines?: string[]): React.ReactNode[] => {
    if (!lines || lines.length === 0) return [];

    const result: React.ReactNode[] = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        const match = line.match(/📚\s*Resource\s*\[(.+?)\]/);
        if (match && i + 1 < lines.length) {
            const title = match[1];
            const url = lines[i + 1].trim();
            result.push(
                <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                >
                    {'📚 Ressource : ' + title}
                </a>,
            );
            i++; // on saute l'URL
        } else {
            result.push(line); // texte simple
        }
    }

    return result;
};

export default function SeoList({ items }: { items: React.ReactNode[] }) {
    if (!items || items.length === 0)
        return <p className="text-gray-400">N/A</p>;

    return (
        <ul className="list-inside list-disc space-y-1 text-gray-700 dark:text-gray-300">
            {items.map((item, i) => (
                <li key={i}>{item}</li> // item peut être string ou <a>
            ))}
        </ul>
    );
}
