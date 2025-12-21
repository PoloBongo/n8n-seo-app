import ReactMarkdown, { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

type SeoChatAnswerProps = {
    answer: string;
};

export default function SeoChatAnswer({ answer }: SeoChatAnswerProps) {
    if (!answer) return null;

    // Définition du composant code avec types explicites
    const components: Components = {
        code: ({
            inline,
            className,
            children,
            ...props
        }: {
            inline?: boolean;
            className?: string;
            children?: React.ReactNode;
        }) => {
            const match = /language-(\w+)/.exec(className || '');
            if (inline) {
                return (
                    <code className={className} {...props}>
                        {children}
                    </code>
                );
            }
            return (
                <pre
                    className={`overflow-x-auto rounded bg-gray-800 p-3 text-sm ${
                        match ? 'text-green-300' : 'text-gray-300'
                    }`}
                >
                    <code className={className} {...props}>
                        {children}
                    </code>
                </pre>
            );
        },
    };

    return (
        <div className="mt-2 rounded border border-gray-600 bg-gray-700 p-4">
            <h4 className="mb-2 font-bold text-white">Réponse IA</h4>
            <div className="prose prose-invert max-w-none text-gray-200">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={components}
                >
                    {answer}
                </ReactMarkdown>
            </div>
        </div>
    );
}
