import { difficultyBackgroundColors, priorityColors } from '@/utils/seo-utils';
import SeoDetail from './details';

export default function SeoHeader({
    severite,
    scorePriorityText,
    categorie,
    scoreActuel,
}: {
    severite: string;
    scorePriorityText: string;
    categorie: string;
    scoreActuel: string | number;
}) {
    return (
        <div className="border-b border-gray-700 bg-gray-700 px-6 py-4 transition-colors duration-300">
            <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                    <SeoDetail
                        text={severite}
                        className={`rounded-full px-3 py-1 text-sm font-medium text-white ${priorityColors[severite]}`}
                    />

                    <SeoDetail
                        text={`${scorePriorityText} Priorité`}
                        className={`inline-block rounded-full px-3 py-1 text-sm font-medium text-white ${difficultyBackgroundColors[scorePriorityText]}`}
                    />

                    <span className="text-sm text-gray-600 dark:text-gray-400">
                        Catégorie: {categorie}
                    </span>
                </div>
                <div className="flex items-center space-x-4">
                    {typeof scoreActuel === 'number' && (
                        <span className="text-danger text-lg font-semibold dark:text-red-400">
                            Score: {scoreActuel}%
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
