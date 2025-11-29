import { JSX } from 'react';

export default function SeoSection({
    title,
    children,
    balise = 'p',
    divClassName = '',
    TagClassName = '',
    pClassName = '',
    displayCode = false,
}: {
    title: string;
    children: React.ReactNode;
    balise?: keyof JSX.IntrinsicElements;
    divClassName?: string;
    TagClassName?: string;
    pClassName?: string;
    displayCode?: boolean;
}) {
    const Tag = balise;

    return (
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
            <p
                className={
                    pClassName ? pClassName : 'text-gray-900 dark:text-white'
                }
            >
                {children}
            </p>
            {displayCode && (
                <pre className="text-gray-700 dark:text-gray-300">
                    <code>{children}</code>
                </pre>
            )}
        </div>
    );
}
