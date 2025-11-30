import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

import SeoItem from '@/components/seo-item/index';
import useSeoReports from '@/hooks/use-seo-reports';
import { seoreport } from '@/routes';
import { Audit } from '@/types/seo';
import { useState } from 'react';

import axios from 'axios';

type SeoReport = {
    url: string;
    audits: Audit[];
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Rapports SEO',
        href: seoreport().url,
    },
];

type UseSeoReportsOptions = {
    clientId: number | string;
    token?: string | null;
};

export default function SeoReportsPage({
    clientId,
    token,
}: UseSeoReportsOptions) {
    const { reports, loadingList, errorList, refreshList, fetchReport } =
        useSeoReports({ clientId, token });

    const [selectedReport, setSelectedReport] = useState<SeoReport | null>(
        null,
    );
    const [loadingReport, setLoadingReport] = useState(false);
    const [reportError, setReportError] = useState<string | null>(null);

    const [inputUrl, setInputUrl] = useState('');
    const [creating, setCreating] = useState(false);
    const [createError, setCreateError] = useState<string | null>(null);

    const splitToArray = (value?: string | string[]): string[] => {
        if (!value) return [];
        if (Array.isArray(value)) return value;
        return value
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean);
    };

    async function openReport(reportId: number) {
        setSelectedReport(null);
        setReportError(null);
        setLoadingReport(true);

        try {
            const data = await fetchReport(reportId);
            const mappedAudits = (data.audits || []).map((audit: Audit) => {
                const scoreActuelNum =
                    typeof audit.scoreActuel === 'string'
                        ? Number(audit.scoreActuel.split('/')[0])
                        : (audit.scoreActuel ?? 0);

                const scoreObjectifNum =
                    typeof audit.scoreObjectif === 'string'
                        ? Number(audit.scoreObjectif.split('/')[0])
                        : (audit.scoreObjectif ?? 0);

                return {
                    severite: audit.severite || 'Inconnue',
                    scorePriorite: audit.scorePriorite || scoreActuelNum,
                    categorie: audit.categorie || 'Catégorie inconnue',
                    titre: audit.titre || 'Untitled audit',
                    scoreActuel: scoreActuelNum,
                    scoreObjectif: scoreObjectifNum,
                    descriptionProbleme: audit.descriptionProbleme || '',
                    ecartScore: audit.ecartScore || 0,
                    causeRacine: audit.causeRacine || '',
                    impactUtilisateur: audit.impactUtilisateur || '',
                    impactPerformance: audit.impactPerformance || '',
                    exemplesCode: audit.exemplesCode || '',
                    competencesRequises: audit.competencesRequises || 'N/A',
                    prerequis: audit.prerequis || '',
                    configServeur: audit.configServeur || '',
                    impactBusiness: audit.impactBusiness || '',
                    problemesLies: audit.problemesLies || '',
                    solutionsAlternatives: audit.solutionsAlternatives || '',
                    procedureTest: splitToArray(audit.procedureTest),
                    ressourcesDocumentation:
                        audit.ressourcesDocumentation || '',
                    targetScore: audit.scorePriorite || 100,
                    gapScore: audit.gapScore || 0,
                    dependances: audit.dependances || '',
                    impactSEO: audit.impactSEO || '',
                    impactQuickFix: audit.impactQuickFix || '',
                    etapesCorrection: splitToArray(audit.etapesCorrection),
                    avertissements: audit.avertissements || '',
                    tempsEstime: audit.tempsEstime || '',
                    difficulte: audit.difficulte || 'N/A',
                    fichiersAModifier: splitToArray(audit.fichiersAModifier),
                    ressourcesAffectees: splitToArray(
                        audit.ressourcesAffectees,
                    ),
                    outilsValidation: audit.outilsValidation || '',
                    gainScoreNumerique: audit.gainScoreNumerique,
                    gainPerformance: audit.gainPerformance,
                };
            });
            const auditsToDisplay = mappedAudits.filter(
                (audit: Audit) => Number(audit.scoreActuel) < 100,
            );

            setSelectedReport({ url: data.url, audits: auditsToDisplay });
        } catch (err: unknown) {
            if (err instanceof Error) setReportError(err.message);
            else setReportError(String(err));
        } finally {
            setLoadingReport(false);
        }
    }

    async function startSeoCheck() {
        setCreating(true);
        setCreateError(null);

        try {
            const csrfToken = document
                .querySelector('meta[name="csrf-token"]')
                ?.getAttribute('content');

            await axios.post(
                '/seo/start',
                { user_id: clientId, url: inputUrl },
                {
                    headers: { 'X-CSRF-TOKEN': csrfToken || '' },
                    withCredentials: true,
                },
            );

            setInputUrl('');
            refreshList();
        } catch (err: unknown) {
            if (err instanceof Error) setReportError(err.message);
            else setReportError(String(err));
        } finally {
            setCreating(false);
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Rapports SEO" />

            <div className="container mx-auto p-6">
                <h1 className="mb-6 text-2xl font-bold">Analyses SEO</h1>

                {/* SECTION : Déclencher une analyse */}
                <div className="mb-8 rounded border border-gray-700 bg-gray-800 p-4">
                    <h2 className="mb-3 font-semibold">Lancer une analyse</h2>

                    <div className="flex gap-3">
                        <input
                            value={inputUrl}
                            onChange={(e) => setInputUrl(e.target.value)}
                            placeholder="https://site-a-analyser.com"
                            className="flex-1 rounded bg-gray-700 p-2 text-white"
                        />

                        <button
                            onClick={startSeoCheck}
                            disabled={creating}
                            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-500 disabled:opacity-50"
                        >
                            {creating ? 'Analyse en cours…' : 'Analyser'}
                        </button>
                    </div>

                    {createError && (
                        <p className="mt-2 text-red-400">{createError}</p>
                    )}
                </div>

                {/* SECTION : LISTE DES RAPPORTS */}
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-bold">Vos rapports</h2>
                    <button
                        onClick={refreshList}
                        className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-500"
                    >
                        Actualiser
                    </button>
                </div>

                {loadingList && <p>Chargement…</p>}
                {errorList && (
                    <p className="text-red-500">Erreur: {errorList}</p>
                )}

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {reports.map(
                        (r: {
                            id: number;
                            url: string;
                            created_at: string;
                        }) => (
                            <div
                                key={r.id}
                                className="rounded border border-gray-700 bg-gray-800 p-4"
                            >
                                <div className="flex justify-between">
                                    <div>
                                        <div className="text-sm text-gray-400">
                                            {new Date(
                                                r.created_at,
                                            ).toLocaleString()}
                                        </div>
                                        <div className="text-lg font-semibold">
                                            {r.url}
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => openReport(r.id)}
                                        className="rounded bg-green-600 px-3 py-1 text-white hover:bg-green-500"
                                    >
                                        Voir
                                    </button>
                                </div>
                            </div>
                        ),
                    )}
                </div>

                {/* SECTION : RAPPORT OUVERT */}
                <div className="mt-8">
                    {loadingReport && <p>Chargement du rapport…</p>}
                    {reportError && (
                        <p className="text-red-500">Erreur: {reportError}</p>
                    )}

                    {selectedReport && (
                        <div>
                            <h2 className="mb-4 text-xl font-bold">
                                Rapport — {selectedReport.url}
                            </h2>

                            {selectedReport.audits?.length === 0 && (
                                <p>Aucun problème trouvé.</p>
                            )}

                            {selectedReport.audits?.map((audit, i) => (
                                <div
                                    className="space-y-6"
                                    id="seoItemsContainer"
                                >
                                    <SeoItem key={i} audit={audit} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
