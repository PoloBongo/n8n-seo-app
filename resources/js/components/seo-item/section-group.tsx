type SectionItem = {
    title: string;
    value: React.ReactNode;
    className?: string; // pour colorer la valeur (ex: difficulté)
};

export default function SeoSectionGroup({
    sections,
}: {
    sections: SectionItem[];
}) {
    return (
        <div className="rounded-lg bg-gray-700 p-4 transition-colors duration-300">
            {sections.map((s, i) => (
                <div key={i}>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        {s.title}
                    </p>
                    <p
                        className={`font-semibold text-gray-900 dark:text-white ${s.className || ''}`}
                    >
                        {s.value}
                    </p>
                </div>
            ))}
        </div>
    );
}
