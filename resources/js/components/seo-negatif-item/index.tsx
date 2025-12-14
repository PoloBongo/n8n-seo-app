import { ExempleCode, NegatifAudit } from '@/types/seo';
import {
    cleanList,
    cleanMultilineText,
    difficultyColors,
    parseArrayString,
} from '@/utils/seo-utils';
import React, { useState } from 'react';
import SeoList, { parseLinksMultiline } from '../seo-item/lists';
import SeoSection from '../seo-item/section';
import SeoSectionGroup from '../seo-item/section-group';
import SeoHeader from './header';

export default function SeoNegatifItem({
    audit = {},
}: {
    audit?: NegatifAudit;
}) {
    const {
        severite = 'Inconnue',
        categorie = 'Catégorie inconnue',
        titre = '',
        scoreActuel = 0,
        scoreObjectif = 0,
        ecartScore = '',
        descriptionProbleme = '',
        causeRacine = '',
        ressourcesAffectees = [],
        solutionsAlternatives = '',
        ressourcesDocumentation = '',
        difficulte = '',
        impactPerformance = '',
        impactUtilisateur = '',
        configServeur = '',
        problemesLies = '',
        impactSEO = '',
        prerequis = '',
        avertissements = '',
        dependances = '',
        competencesRequises = '',
        procedureTest = [],
        impactBusiness = '',
        tempsEstime = '',
        fichiersAModifier = [],
        impactQuickFix = '',
        outilsValidation = '',
        gainScoreNumerique = '',
        gainPerformance = '',
    } = audit;
    const [isOpen, setIsOpen] = useState<boolean>(true);

    // Nettoyage
    const cleanDocs = parseLinksMultiline(
        cleanMultilineText(ressourcesDocumentation),
    );
    const cleanSolutions = cleanMultilineText(solutionsAlternatives);
    const cleanSkillsRequired = cleanMultilineText(competencesRequises);
    const cleanOutilsValidation = cleanMultilineText(outilsValidation);
    const cleanProcedureTest = cleanList(procedureTest);

    const exemplesCode: ExempleCode[] = React.useMemo(() => {
        if (!audit.exemplesCode) return [];
        if (typeof audit.exemplesCode === 'string') {
            try {
                const parsed = JSON.parse(audit.exemplesCode);
                if (Array.isArray(parsed)) return parsed;
            } catch (e) {
                console.error('JSON invalide pour exemplesCode:', e);
            }
            return [];
        }
        return audit.exemplesCode;
    }, [audit.exemplesCode]);

    return (
        <div className="mb-8 overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-sm">
            <SeoHeader
                severite={severite}
                scorePriorityText={difficulte}
                categorie={categorie}
                scoreActuel={scoreActuel}
                isOpen={isOpen}
                onToggle={() => setIsOpen(!isOpen)}
            />
            <div
                className={`overflow-hidden p-6 transition-[max-height,opacity,padding] duration-300 ${
                    isOpen
                        ? 'max-h-[2000px] py-6 opacity-100'
                        : 'max-h-0 py-0 opacity-0'
                }`}
            >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    <div className="space-y-6">
                        <div>
                            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                                {titre || 'Titre inconnu'}
                            </h3>
                            <div className="mb-4 flex items-center space-x-4">
                                <div className="flex-1">
                                    <div className="mb-1 flex justify-between text-sm text-gray-600 dark:text-gray-400">
                                        <span>Actuel: {scoreActuel}%</span>
                                        <span>Objectif: {scoreObjectif}%</span>
                                    </div>
                                    <div className="dark:bg-dark-600 h-2 w-full rounded-full bg-green-600">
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
                                {impactUtilisateur}
                            </SeoSection>

                            <SeoSection
                                title="Impact SEO"
                                pClassName="font-semibold text-gray-900 dark:text-white"
                            >
                                {impactSEO}
                            </SeoSection>
                        </div>

                        <SeoSection
                            title="Description du problème"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {descriptionProbleme}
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
                            {impactPerformance}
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
                            title="Prérequis"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            <SeoList items={parseArrayString(prerequis)} />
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
                                <SeoList items={ressourcesAffectees} />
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
                                            'text-gray-900',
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
                            {impactQuickFix}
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
                            <SeoList items={parseArrayString(avertissements)} />
                        </SeoSection>

                        <SeoSection
                            title="Exemple de code"
                            balise="h4"
                            divClassName="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-blue-500/20 dark:bg-blue-500/10"
                            TagClassName="text-warning mb-2 font-semibold dark:text-blue-400"
                            displayCode={true}
                            codeExamples={exemplesCode}
                        ></SeoSection>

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
                                <SeoList items={ressourcesAffectees} />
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
                                            {gainScoreNumerique
                                                ? `+${gainScoreNumerique}%`
                                                : 'N/A'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">
                                            Performance:
                                        </span>
                                        <span className="text-success font-semibold dark:text-green-400">
                                            {!isNaN(Number(gainPerformance))
                                                ? `+${gainPerformance}%`
                                                : 'N/A'}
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
