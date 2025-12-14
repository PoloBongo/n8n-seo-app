export type ExempleCode = {
    langage: string;
    avant: string;
    apres: string;
};

export type NegatifAudit = {
    scorePriorite?: number;
    scoreActuel?: string | number;
    scoreObjectif?: string | number;
    categorie?: string;
    titre?: string;
    descriptionProbleme?: string;
    impact?: string;
    ressourcesAffectees?: string[];
    competencesRequises?: string;
    exemplesCode?: string | ExempleCode[];
    configServeur?: string;
    problemesLies?: string;
    solutionsAlternatives?: string;
    ressourcesDocumentation?: string;
    procedureTest?: string[];
    prerequis?: string;
    causeRacine?: string;
    difficulte?: string;
    ecartScore?: number;
    dependances?: string;
    impactQuickFix?: string;
    impactBusiness?: string;
    etapesCorrection?: string[];
    avertissements?: string;
    tempsEstime?: string;
    fichiersAModifier?: string[];
    outilsValidation?: string;
    gainScoreNumerique?: number;
    gainPerformance?: number;
    impactPerformance?: string;
    impactUtilisateur?: string;
    impactSEO?: string;
    severite?: string;
};

export type PositifAudit = {
    scoreActuel?: number;
    categorie?: string;
    titre?: string;
    message?: string;
    strengths?: string;
    whyItIsPerfect?: string;
    bestPracticesRespected?: string;
    adviceForMaintainingScore?: string;
};
