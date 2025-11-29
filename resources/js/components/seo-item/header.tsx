import { priorityColors } from '@/utils/seo-utils';
import SeoDetail from './details';

export default function SeoHeader({
    priority,
    scorePriorityText,
    scorePriorityColor,
    category,
    score,
}: {
    priority: string;
    scorePriorityText: string;
    scorePriorityColor: string;
    category: string;
    score: number | null;
}) {
    return (
        <div className="border-b border-gray-700 bg-gray-700 px-6 py-4 transition-colors duration-300">
            <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                    <SeoDetail
                        text={priority}
                        className={`rounded-full px-3 py-1 text-sm font-medium text-white ${priorityColors[priority]}`}
                    />

                    <SeoDetail
                        text={`${scorePriorityText} Priorité`}
                        className={`inline-block rounded-full px-3 py-1 text-sm font-medium text-white ${scorePriorityColor}`}
                    />

                    <span className="text-sm text-gray-600 dark:text-gray-400">
                        Catégorie: {category}
                    </span>
                </div>
                <div className="flex items-center space-x-4">
                    {typeof score === 'number' && (
                        <span className="text-danger text-lg font-semibold dark:text-red-400">
                            Score: {score}%
                        </span>
                    )}
                    <button className="text-primary transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                        <i className="fas fa-chevron-down"></i>
                    </button>
                </div>
            </div>
        </div>
    );
}
