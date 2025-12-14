import { difficultyBackgroundColors, priorityColors } from '@/utils/seo-utils';
import SeoDetail from '../seo-item/details';

export default function SeoHeader({
    severite,
    scorePriorityText,
    categorie,
    scoreActuel,
    isOpen,
    onToggle,
}: {
    severite: string;
    scorePriorityText: string;
    categorie: string;
    scoreActuel: string | number;
    isOpen: boolean;
    onToggle: () => void;
}) {
    return (
        <div
            className="cursor-pointer border-b border-gray-700 bg-gray-700 px-6 py-4 transition-colors duration-300 select-none"
            onClick={onToggle}
            aria-expanded={isOpen}
        >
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
                    <i
                        className={`fas fa-chevron-down text-primary transition-transform duration-300 dark:text-blue-400 ${
                            isOpen ? 'rotate-180' : ''
                        }`}
                    ></i>
                </div>
            </div>
        </div>
    );
}
