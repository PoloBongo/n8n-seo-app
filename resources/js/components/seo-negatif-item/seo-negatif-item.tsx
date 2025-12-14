type NegatifAudit = {
    priority?: string;
    scorePriorite?: number;
    category?: string;
    title?: string;
    score?: number;
    problem?: string;
    fix?: string;
    impact?: string;
    affectedResources?: string[];
    competencesRequises?: string;
    exemplesCode?: string;
    configServeur?: string;
    problemesLies?: string;
    solutionsAlternatives?: string;
    ressourcesDocumentation?: string[];
    procedureTest?: string[];
    prerequis?: string;
    causeRacine?: string;
    difficulte?: string;
    ecartScore?: number;
    targetScore?: number;
    performanceImpact?: string;
    dependances?: string;
    userImpact?: string;
    seoImpact?: string;
    quickFix?: string;
    impactBusiness?: string;
    etapesCorrection?: string[];
    avertissements?: string;
    tempsEstime?: string;
    fichiersAModifier?: string[];
    skillsRequired?: string;
    outilsValidation?: string[];
    potentialGain?: {
        seo: string;
        performance: string;
    };
};

type SeoNegatifItemProps = {
    audit?: NegatifAudit;
};

export default function SeoNegatifItem({ audit = {} }: SeoNegatifItemProps) {
    const {
        priority = 'Moyenne',
        scorePriorite = 0,
        category = 'Catégorie inconnue',
        title = '',
        score = null,
        problem = '',
        causeRacine = '',
        affectedResources = [],
        competencesRequises = '',
        exemplesCode = '',
        configServeur = '',
        solutionsAlternatives = '',
        impactBusiness = '',
        problemesLies = '',
        ressourcesDocumentation = [],
        procedureTest = [],
        prerequis = '',
        ecartScore = 0,
        targetScore = 100,
        performanceImpact = '',
        difficulte = '',
        userImpact = '',
        dependances = '',
        tempsEstime = '',
        seoImpact = '',
        quickFix = '',
        avertissements = '',
        etapesCorrection = [],
        fichiersAModifier = [],
        skillsRequired = '',
        outilsValidation = [],
        potentialGain = { seo: '', performance: '' },
    } = audit;

    const priorityColor =
        {
            Critique: 'bg-red-600',
            Haute: 'bg-yellow-600',
            Faible: 'bg-gray-600',
        }[priority] || 'bg-gray-600';

    const difficultyColor =
        {
            Difficile: 'text-red-500',
            Moyen: 'text-yellow-500',
            Facile: 'text-green-500',
        }[difficulte] || 'text-gray-900 dark:text-white';

    let scorePriorityText = 'Faible';
    let scorePriorityColor = 'bg-gray-600';

    if (scorePriorite >= 100) {
        scorePriorityText = 'Critique';
        scorePriorityColor = 'bg-red-600';
    } else if (scorePriorite >= 50 && scorePriorite < 100) {
        scorePriorityText = 'Haute';
        scorePriorityColor = 'bg-yellow-600';
    }

    const ressourcesNettoyees = ressourcesDocumentation
        .map((line: string) => line.trim()) // supprime espaces
        .filter((line: string) => line) // supprime lignes vides
        .filter((line, idx, arr) => arr.indexOf(line) === idx); // supprime doublons

    const solutionsNettoyees = solutionsAlternatives
        ? solutionsAlternatives
              .split('\n') // découpe par saut de ligne
              .map((line) => line.trim()) // supprime espaces avant/après
              .filter((line) => line) // supprime lignes vides
              .filter((line, idx, arr) => arr.indexOf(line) === idx) // supprime doublons
        : [];

    return (
        <div className="mb-8 overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-sm">
            <div className="border-b border-gray-700 bg-gray-700 px-6 py-4 transition-colors duration-300">
                <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                        <span
                            className={`rounded-full px-3 py-1 text-sm font-medium text-white ${priorityColor}`}
                        >
                            {priority}
                        </span>
                        <span
                            className={`inline-block rounded-full px-3 py-1 text-sm font-medium text-white ${scorePriorityColor}`}
                        >
                            {scorePriorityText} Priorité
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            Catégorie: {category || 'Catégorie inconnue'}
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

            <div className="p-6">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    <div className="space-y-6">
                        <div>
                            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                                {title || 'Titre inconnu'}
                            </h3>
                            <div className="mb-4 flex items-center space-x-4">
                                <div className="flex-1">
                                    <div className="mb-1 flex justify-between text-sm text-gray-600 dark:text-gray-400">
                                        <span>Actuel: {score}%</span>
                                        <span>Objectif: {targetScore}%</span>
                                    </div>
                                    <div className="dark:bg-dark-600 h-2 w-full rounded-full bg-gray-200">
                                        <div
                                            className="bg-danger h-2 rounded-full dark:bg-red-500"
                                            style={{
                                                width: `${ecartScore}%`,
                                            }}
                                        ></div>
                                    </div>
                                    <span className="text-danger text-sm dark:text-red-400">
                                        Écart: {ecartScore}%
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-lg bg-gray-700 p-4 transition-colors duration-300">
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Impact Utilisateur
                                </p>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                    {userImpact || 'N/A'}
                                </p>
                            </div>
                            <div className="rounded-lg bg-gray-700 p-4 transition-colors duration-300">
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Impact SEO
                                </p>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                    {seoImpact || 'N/A'}
                                </p>
                            </div>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Description du Problème
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {problem || 'Aucune description fournie.'}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Cause Racine
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {causeRacine || 'Aucune cause fournie.'}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Impact Performance
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {performanceImpact || 'Aucun impact fourni.'}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Config Serveur
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {configServeur ||
                                    'Aucune configuration fournie.'}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Compétences Requises
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {competencesRequises ||
                                    'Aucune compétence spécifique requise.'}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Prérequis
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {prerequis ||
                                    'Aucun prérequis spécifique fourni.'}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Procédure de Test
                            </h4>
                            <ul className="list-inside list-disc space-y-1 text-gray-700 dark:text-gray-300">
                                {procedureTest.map((step, idx) => (
                                    <li key={idx}>{step}</li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Impact Business
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {impactBusiness ||
                                    'Aucun impact business fourni.'}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Problèmes Liés
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {problemesLies || 'Aucun problème lié fourni.'}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Ressources de Documentation
                            </h4>
                            <ul className="list-inside list-disc space-y-1 text-gray-700 dark:text-gray-300">
                                {ressourcesNettoyees.map((item, idx) => {
                                    // si c'est une URL, on la saute (on l'affichera avec le titre précédent)
                                    if (item.startsWith('http')) return null;

                                    const url = ressourcesNettoyees[
                                        idx + 1
                                    ]?.startsWith('http')
                                        ? ressourcesNettoyees[idx + 1]
                                        : null;

                                    return (
                                        <li
                                            key={idx}
                                            className="flex flex-col gap-1"
                                        >
                                            <span className="flex items-center gap-2 text-gray-100 dark:text-gray-200">
                                                📚 <strong>{item}</strong>
                                            </span>
                                            {url && (
                                                <a
                                                    href={url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-sm text-blue-400 hover:underline dark:text-blue-300"
                                                >
                                                    {url}
                                                </a>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-lg bg-gray-700 p-4 transition-colors duration-300">
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Ressources Affectées
                                </p>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                    {affectedResources.length > 0 ? (
                                        <ul className="list-inside list-disc text-gray-700 dark:text-gray-300">
                                            {affectedResources.map(
                                                (res, idx) => (
                                                    <li key={idx}>{res}</li>
                                                ),
                                            )}
                                        </ul>
                                    ) : (
                                        <p className="text-gray-700 dark:text-gray-300">
                                            Aucune ressource
                                        </p>
                                    )}
                                </p>
                            </div>
                            <div className="rounded-lg bg-gray-700 p-4 transition-colors duration-300">
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Temps Estimé
                                </p>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                    {tempsEstime || 'N/A'}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Difficulté
                                </p>
                                <p
                                    className={`font-semibold ${difficultyColor}`}
                                >
                                    {difficulte || 'N/A'}
                                </p>
                            </div>
                        </div>
                        <div>
                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                Quick Fix
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {quickFix || 'Aucune solution rapide fournie.'}
                            </p>
                        </div>

                        <div className="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-red-500/20 dark:bg-red-500/10">
                            <h4 className="text-warning mb-2 font-semibold dark:text-red-400">
                                Dépendances
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {dependances || 'Aucune dépendance fournie.'}
                            </p>
                        </div>

                        <div className="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-yellow-500/20 dark:bg-yellow-500/10">
                            <h4 className="text-warning mb-2 font-semibold dark:text-yellow-400">
                                Avertissements
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">
                                {avertissements || 'Aucun avertissement.'}
                            </p>
                        </div>

                        <div className="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-blue-500/20 dark:bg-blue-500/10">
                            <h4 className="text-warning mb-2 font-semibold dark:text-blue-400">
                                Exemple de code
                            </h4>
                            <pre className="text-gray-700 dark:text-gray-300">
                                <code>{exemplesCode}</code>
                            </pre>
                        </div>

                        <div className="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-cyan-500/20 dark:bg-cyan-500/10">
                            <h4 className="text-warning mb-2 font-semibold dark:text-cyan-400">
                                Solutions Alternatives
                            </h4>

                            {solutionsNettoyees.length > 0 ? (
                                <ul className="list-inside list-disc space-y-1 text-gray-700 dark:text-gray-300">
                                    {solutionsNettoyees.map((sol, idx) => (
                                        <li key={idx}>{sol}</li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-gray-700 dark:text-gray-300">
                                    Aucune solution alternative fournie.
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="dark:border-dark-700 mt-8 border-t border-gray-200 pt-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div className="space-y-4">
                            <div>
                                <h5 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                    Étapes de Correction
                                </h5>
                                <ul className="list-inside list-disc space-y-1 text-gray-700 dark:text-gray-300">
                                    {etapesCorrection.map((step, idx) => (
                                        <li key={idx}>{step}</li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h5 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                    Fichiers à Modifier
                                </h5>
                                <p className="text-gray-700 dark:text-gray-300">
                                    {fichiersAModifier.join(', ') || 'N/A'}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h5 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                    Compétences Requises
                                </h5>
                                <p className="text-gray-700 dark:text-gray-300">
                                    {skillsRequired}
                                </p>
                            </div>
                            <div>
                                <h5 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                    Outils de Validation
                                </h5>
                                <p className="text-gray-700 dark:text-gray-300">
                                    {outilsValidation.join(', ') || 'N/A'}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h5 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                    Gain Potentiel
                                </h5>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">
                                            Score SEO:
                                        </span>
                                        <span className="text-success font-semibold dark:text-green-400">
                                            {potentialGain.seo}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">
                                            Performance:
                                        </span>
                                        <span className="text-success font-semibold dark:text-green-400">
                                            {potentialGain.performance}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
