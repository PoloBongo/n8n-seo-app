import { Audit } from '@/types/seo';
import {
    cleanList,
    cleanMultilineText,
    difficultyColors,
} from '@/utils/seo-utils';
import SeoHeader from './header';
import SeoList from './lists';
import SeoSection from './section';
import SeoSectionGroup from './section-group';

export default function SeoItem({ audit = {} }: { audit?: Audit }) {
    const {
        priority = 'Moyenne',
        scorePriorite = 0,
        category = 'Catégorie inconnue',
        title = '',
        score = null,
        problem = '',
        causeRacine = '',
        affectedResources = [],
        solutionsAlternatives = '',
        ressourcesDocumentation = [],
        difficulte = '',
        performanceImpact = '',
        userImpact = '',
        configServeur = '',
        problemesLies = '',
        seoImpact = '',
        prerequis = '',
        avertissements = '',
        dependances = '',
        targetScore = 0,
        ecartScore = 0,
        competencesRequises = '',
        exemplesCode = '',
        procedureTest = [],
        impactBusiness = '',
        tempsEstime = '',
        fichiersAModifier = [],
        etapesCorrection = [],
        quickFix = '',
        skillsRequired = '',
        outilsValidation = [],
        potentialGain = { seo: '', performance: '' },
    } = audit;

    // Score priorité
    const scorePriorityText =
        scorePriorite >= 100
            ? 'Critique'
            : scorePriorite >= 50
              ? 'Haute'
              : 'Faible';

    const scorePriorityColor =
        scorePriorite >= 100
            ? 'bg-red-600'
            : scorePriorite >= 50
              ? 'bg-yellow-600'
              : 'bg-gray-600';

    // Nettoyage
    const cleanDocs = cleanList(ressourcesDocumentation);
    const cleanSolutions = cleanMultilineText(solutionsAlternatives);
    const cleanSkillsRequired = cleanMultilineText(skillsRequired);
    const cleanOutilsValidation = cleanList(outilsValidation);
    const cleanProcedureTest = cleanList(procedureTest);

    return (
        <div className="mb-8 overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-sm">
            <SeoHeader
                priority={priority}
                scorePriorityText={scorePriorityText}
                scorePriorityColor={scorePriorityColor}
                category={category}
                score={score}
            />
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
                            <SeoSection
                                title="Impact Utilisateur"
                                pClassName="font-semibold text-gray-900 dark:text-white"
                            >
                                {userImpact}
                            </SeoSection>

                            <SeoSection
                                title="Impact SEO"
                                pClassName="font-semibold text-gray-900 dark:text-white"
                            >
                                {seoImpact}
                            </SeoSection>
                        </div>

                        <SeoSection
                            title="Description du problème"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {problem}
                        </SeoSection>

                        <SeoSection
                            title="Cause Racine"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {causeRacine}
                        </SeoSection>

                        <SeoSection
                            title="Impact Performance"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {performanceImpact}
                        </SeoSection>

                        <SeoSection
                            title="Config Serveur"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {configServeur}
                        </SeoSection>

                        <SeoSection
                            title="Compétences Requises"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {competencesRequises}
                        </SeoSection>

                        <SeoSection
                            title="Prérequis"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {prerequis}
                        </SeoSection>

                        <SeoSection
                            title="Procédure de Test"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                        >
                            <SeoList items={cleanProcedureTest} />
                        </SeoSection>

                        <SeoSection
                            title="Impact Business"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {impactBusiness}
                        </SeoSection>

                        <SeoSection
                            title="Problèmes Liés"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {problemesLies}
                        </SeoSection>

                        <SeoSection
                            title="Ressources Documentation"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                        >
                            <SeoList items={cleanDocs} />
                        </SeoSection>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <SeoSection title="Ressources Affectées">
                                <SeoList items={affectedResources} />
                            </SeoSection>

                            <SeoSectionGroup
                                sections={[
                                    {
                                        title: 'Temps Estimé',
                                        value: tempsEstime || 'N/A',
                                    },
                                    {
                                        title: 'Difficulté',
                                        value: difficulte || 'N/A',
                                        className:
                                            difficultyColors[difficulte] ||
                                            'text-gray-300',
                                    },
                                ]}
                            />
                        </div>

                        <SeoSection
                            title="Quick Fix"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {quickFix}
                        </SeoSection>

                        <SeoSection
                            title="Dépendances"
                            balise="h4"
                            divClassName="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-red-500/20 dark:bg-red-500/10"
                            TagClassName="text-warning mb-2 font-semibold dark:text-red-400"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {dependances}
                        </SeoSection>

                        <SeoSection
                            title="Avertissements"
                            balise="h4"
                            divClassName="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-yellow-500/20 dark:bg-yellow-500/10"
                            TagClassName="text-warning mb-2 font-semibold dark:text-yellow-400"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {avertissements}
                        </SeoSection>

                        <SeoSection
                            title="Exemple de code"
                            balise="h4"
                            divClassName="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-blue-500/20 dark:bg-blue-500/10"
                            TagClassName="text-warning mb-2 font-semibold dark:text-blue-400"
                            pClassName="text-gray-700 dark:text-gray-300"
                            displayCode={true}
                        >
                            {exemplesCode}
                        </SeoSection>

                        <SeoSection title="Solutions Alternatives">
                            <SeoList items={cleanSolutions} />
                        </SeoSection>
                    </div>
                </div>
                <div className="dark:border-dark-700 mt-8 border-t border-gray-200 pt-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div className="space-y-4">
                            <SeoSection
                                title="Étapes de Correction"
                                balise="h5"
                                divClassName=""
                                TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            >
                                <SeoList items={affectedResources} />
                            </SeoSection>
                            <SeoSection
                                title="Fichiers à Modifier"
                                balise="h5"
                                divClassName=""
                                TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            >
                                {fichiersAModifier.join(', ')}
                            </SeoSection>
                        </div>
                        <div className="space-y-4">
                            <SeoSection
                                title="Compétences Requises"
                                balise="h5"
                                divClassName=""
                                TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            >
                                <SeoList items={cleanSkillsRequired} />
                            </SeoSection>
                            <SeoSection
                                title="Outils de Validation"
                                balise="h5"
                                divClassName=""
                                TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            >
                                <SeoList items={cleanOutilsValidation} />
                            </SeoSection>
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
