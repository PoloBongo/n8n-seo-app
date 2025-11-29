export default function SeoList({ items }: { items: string[] }) {
    if (!items || items.length === 0)
        return <p className="text-gray-400">N/A</p>;

    return (
        <ul className="list-inside list-disc space-y-1 text-gray-700 dark:text-gray-300">
            {items.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    );
}
