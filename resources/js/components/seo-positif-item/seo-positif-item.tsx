type PositifAudit = {
    scoreActuel?: number;
    categorie?: string;
    titre?: string;
    message?: string;
    strengths?: string;
    whyItIsPerfect?: string;
    bestPracticesRespected?: string;
    adviceForMaintainingScore?: string;
};

type SeoPositifItemProps = {
    audit?: PositifAudit;
};

export default function SeoPositifItem({ audit = {} }: SeoPositifItemProps) {
    const {
        scoreActuel = 100,
        categorie = '',
        titre = '',
        message = '',
        strengths = '',
        whyItIsPerfect = '',
        bestPracticesRespected = '',
        adviceForMaintainingScore = '',
    } = audit;

    return (
        <div className="mb-8 overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-sm">
            <div className="border-b border-gray-700 bg-gray-700 px-6 py-4 transition-colors duration-300">
                <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                        <span
                            className={`rounded-full bg-green-600 px-3 py-1 text-sm font-medium text-white`}
                        >
                            ok
                        </span>
                        <span
                            className={`inline-block rounded-full bg-green-600 px-3 py-1 text-sm font-medium text-white`}
                        >
                            ok Priorité
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            Catégorie: {categorie || 'Catégorie inconnue'}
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
            <div className="border-b border-gray-700 bg-gray-700 px-6 py-4 transition-colors duration-300">
                <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                        {/* <span
                            className={`rounded-full px-3 py-1 text-sm font-medium text-white ${priorityColor}`}
                        >
                            {priority}
                        </span>
                        <span
                            className={`inline-block rounded-full px-3 py-1 text-sm font-medium text-white ${scorePriorityColor}`}
                        >
                            {scorePriorityText} Priorité
                        </span> */}
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            Catégorie: {'Catégorie inconnue'}
                        </span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-danger text-lg font-semibold dark:text-red-400">
                            Score: {scoreActuel}%
                        </span>
                        <button className="text-primary transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                            <i className="fas fa-chevron-down"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div className="p-6">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    <div className="space-y-6">
                        <div>
                            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                                {titre || 'Titre Inconnue'}
                            </h3>
                            <div className="mb-4 flex items-center space-x-4">
                                <div className="flex-1">
                                    <div className="mb-1 flex justify-between text-sm text-gray-600 dark:text-gray-400">
                                        <span>Actuel: 100%</span>
                                        <span>Objectif: 100%</span>
                                    </div>
                                    <div className="dark:bg-dark-600 h-2 w-full rounded-full bg-gray-200">
                                        <div
                                            className="bg-danger h-2 rounded-full dark:bg-red-500"
                                            style={{
                                                width: `0%`,
                                            }}
                                        ></div>
                                    </div>
                                    <span className="text-danger text-sm dark:text-red-400">
                                        Écart: 0%
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Message
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {message || 'Aucune message fournie.'}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Forces
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {strengths || 'Aucune informations fournie.'}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Pourquoi c'est parfait ?
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {whyItIsPerfect ||
                                    'Aucune informations fournie.'}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-green-500/20 dark:bg-green-500/10">
                            <h4 className="text-warning mb-2 font-semibold dark:text-green-400">
                                Meilleures pratiques respectées
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {bestPracticesRespected ||
                                    'Aucune informations fournie.'}
                            </p>
                        </div>

                        <div className="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-blue-500/20 dark:bg-blue-500/10">
                            <h4 className="text-warning mb-2 font-semibold dark:text-blue-400">
                                Conseils pour maintenir son score
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {adviceForMaintainingScore ||
                                    'Aucune informations requise.'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
