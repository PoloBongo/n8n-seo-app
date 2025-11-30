import { ExempleCode } from '@/types/seo';
import { hasContent } from '@/utils/seo-utils';
import { JSX } from 'react';

function CodeBlock({
    langage,
    code,
    label,
}: {
    langage: string;
    code: string;
    label: string;
}) {
    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                    {label}
                </span>
                <span className="rounded bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {langage}
                </span>
            </div>
            <pre className="overflow-x-auto rounded-md bg-gray-900 p-4 whitespace-pre-wrap">
                <code className="text-sm text-gray-100">{code}</code>
            </pre>
        </div>
    );
}

export default function SeoSection({
    title,
    children,
    codeExamples = [],
    balise = 'p',
    divClassName = '',
    TagClassName = '',
    pClassName = '',
    displayCode = false,
}: {
    title: string;
    children?: React.ReactNode;
    codeExamples?: ExempleCode[];
    balise?: keyof JSX.IntrinsicElements;
    divClassName?: string;
    TagClassName?: string;
    pClassName?: string;
    displayCode?: boolean;
}) {
    const Tag = balise;

    return (
        <>
            {hasContent(children) && (
                <div
                    className={
                        divClassName
                            ? divClassName
                            : 'rounded-lg bg-gray-700 p-4 transition-colors duration-300'
                    }
                >
                    <Tag
                        className={
                            TagClassName
                                ? TagClassName
                                : 'text-sm text-gray-600 dark:text-gray-400'
                        }
                    >
                        {title}
                    </Tag>

                    {!displayCode ? (
                        <p
                            className={
                                pClassName
                                    ? pClassName
                                    : 'text-gray-900 dark:text-white'
                            }
                        >
                            {children}
                        </p>
                    ) : Array.isArray(codeExamples) ? (
                        codeExamples.map((ex, i) => (
                            <CodeBlock
                                key={i}
                                langage={ex.langage}
                                code={`Avant:\n${ex.avant}\n\nAprès:\n${ex.apres}`}
                                label="Exemple de code"
                            />
                        ))
                    ) : (
                        <CodeBlock
                            langage="Code"
                            code={String(codeExamples)}
                            label="Exemple de code"
                        />
                    )}
                </div>
            )}
        </>
    );
}
