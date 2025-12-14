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

export const parseSeoList = (value?: string | string[]): React.ReactNode[] => {
    if (!value) return [];

    // 1️⃣ Déjà un tableau
    if (Array.isArray(value)) {
        return value.map((v) => v.toString());
    }

    const trimmed = value.trim();

    // 2️⃣ JSON string valide
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
        try {
            const parsed = JSON.parse(trimmed);
            if (Array.isArray(parsed)) {
                return parsed.map((v) => v.toString());
            }
        } catch {
            /* continue */
        }
    }

    // 3️⃣ Séparateur emoji 👌
    if (trimmed.includes('👌')) {
        return trimmed
            .split('👌')
            .map((s) => s.trim())
            .filter(Boolean);
    }

    // 4️⃣ Multiline classique
    if (trimmed.includes('\n')) {
        return trimmed
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean);
    }

    // 5️⃣ Fallback : une seule ligne
    return [trimmed];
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
