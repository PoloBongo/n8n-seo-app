import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

import SeoNegatifItem from '@/components/seo-negatif-item/index';
import SeoPositifItem from '@/components/seo-positif-item/index';
import useSeoReports from '@/hooks/use-seo-reports';
import { seoreport } from '@/routes';
import { NegatifAudit, PositifAudit } from '@/types/seo';
import { scoreToNumber } from '@/utils/seo-utils';
import { useState } from 'react';

import axios from 'axios';

type SeoNegatifReport = {
    url: string;
    audits: NegatifAudit[];
};

type SeoPositifReport = {
    url: string;
    audits: PositifAudit[];
};

type SeoReport = SeoNegatifReport | SeoPositifReport;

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
    const { reports, loadingList, errorList, meta, goToPage, refreshList, fetchReport } =
        useSeoReports({ clientId, token, perPage: 6 });

    const [selectedReport, setSelectedReport] = useState<{
        type: 'negatif' | 'positif';
        url: string;
        audits: NegatifAudit[] | PositifAudit[];
    } | null>(null);
    const [reportId, setReportId] = useState<number>(-1);
    const [typeReportOpen, setTypeReportOpen] =
        useState<string>('negatif-report');
    const [loadingReport, setLoadingReport] = useState(false);
    const [reportError, setReportError] = useState<string | null>(null);

    const [inputUrl, setInputUrl] = useState('');
    const [creating, setCreating] = useState(false);
    const [createError, setCreateError] = useState<string | null>(null);

    const [auditPage, setAuditPage] = useState(1);
    const AUDITS_PER_PAGE = 10;

    const splitToArray = (value?: string | string[]): string[] => {
        if (!value) return [];
        if (Array.isArray(value)) return value;
        return value
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean);
    };

    async function openReport(reportId: number, isNegatifReport: boolean) {
        setSelectedReport(null);
        setReportError(null);
        setLoadingReport(true);

        try {
            const data = await fetchReport(reportId);

            if (isNegatifReport) {
                const mappedAudits: NegatifAudit[] = (data.audits || []).map(
                    (audit: NegatifAudit) => {
                        const scoreActuelNum =
                            typeof audit.scoreActuel === 'string'
                                ? Number(audit.scoreActuel.split('/')[0])
                                : (audit.scoreActuel ?? 0);

                        const scoreObjectifNum =
                            typeof audit.scoreObjectif === 'string'
                                ? Number(audit.scoreObjectif.split('/')[0])
                                : (audit.scoreObjectif ?? 0);

                        return {
                            ...audit,
                            scoreActuel: scoreActuelNum,
                            scoreObjectif: scoreObjectifNum,
                            scorePriorite:
                                audit.scorePriorite ?? scoreActuelNum,
                            categorie: audit.categorie ?? 'Catégorie inconnue',
                            titre: audit.titre ?? 'Untitled audit',
                            severite: audit.severite ?? 'Inconnue',
                            descriptionProbleme:
                                audit.descriptionProbleme ?? '',
                            causeRacine: audit.causeRacine ?? '',
                            impactUtilisateur: audit.impactUtilisateur ?? '',
                            impactPerformance: audit.impactPerformance ?? '',
                            impactBusiness: audit.impactBusiness ?? '',
                            impactSEO: audit.impactSEO ?? '',
                            impactQuickFix: audit.impactQuickFix ?? '',
                            competencesRequises:
                                audit.competencesRequises ?? 'N/A',
                            prerequis: audit.prerequis ?? '',
                            configServeur: audit.configServeur ?? '',
                            problemesLies: audit.problemesLies ?? '',
                            solutionsAlternatives:
                                audit.solutionsAlternatives ?? '',
                            procedureTest: splitToArray(audit.procedureTest),
                            ressourcesDocumentation:
                                audit.ressourcesDocumentation ?? '',
                            dependances: audit.dependances ?? '',
                            etapesCorrection: splitToArray(
                                audit.etapesCorrection,
                            ),
                            avertissements: audit.avertissements ?? '',
                            tempsEstime: audit.tempsEstime ?? '',
                            difficulte: audit.difficulte ?? 'N/A',
                            fichiersAModifier: splitToArray(
                                audit.fichiersAModifier,
                            ),
                            ressourcesAffectees: splitToArray(
                                audit.ressourcesAffectees,
                            ),
                            outilsValidation: audit.outilsValidation ?? '',
                            gainScoreNumerique: audit.gainScoreNumerique,
                            gainPerformance: audit.gainPerformance,
                        };
                    },
                );

                const filteredAudits = mappedAudits.filter((audit) => {
                    const score = scoreToNumber(audit.scoreActuel);
                    return score !== null && score < 100;
                });

                setAuditPage(1);
                setSelectedReport({
                    type: 'negatif',
                    url: data.url,
                    audits: filteredAudits,
                });
            } else {
                const mappedAudits: PositifAudit[] = (data.audits || []).map(
                    (audit: PositifAudit) => ({
                        scoreActuel: audit.scoreActuel,
                        categorie: audit.categorie,
                        titre: audit.titre,
                        message: audit.message,
                        strengths: audit.strengths ?? '',
                        whyItIsPerfect: audit.whyItIsPerfect ?? '',
                        bestPracticesRespected:
                            audit.bestPracticesRespected ?? '',
                        adviceForMaintainingScore:
                            audit.adviceForMaintainingScore ?? '',
                    }),
                );

                const filteredAudits = mappedAudits.filter((audit) => {
                    const score = scoreToNumber(audit.scoreActuel);
                    return score !== null && score >= 100;
                });

                setAuditPage(1);
                setSelectedReport({
                    type: 'positif',
                    url: data.url,
                    audits: filteredAudits,
                });
            }

            setReportId(reportId);
        } catch (err: unknown) {
            setReportError(err instanceof Error ? err.message : String(err));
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
                                            {new Date(r.created_at).toLocaleString()}
                                        </div>
                                        <div className="text-lg font-semibold">
                                            {r.url}
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => openReport(r.id, true)}
                                        className="rounded bg-green-600 px-3 py-1 text-white hover:bg-green-500"
                                    >
                                        Voir
                                    </button>
                                </div>
                            </div>
                        ),
                    )}
                </div>

                {meta.lastPage > 1 && (
                    <div className="mt-4 flex items-center justify-center gap-2">
                        <button
                            disabled={meta.currentPage === 1}
                            onClick={() => goToPage(meta.currentPage - 1)}
                            className="rounded bg-gray-700 px-3 py-1 text-white disabled:opacity-40 hover:bg-gray-600"
                        >
                            ← Précédent
                        </button>

                        {Array.from({ length: meta.lastPage }, (_, i) => i + 1).map((p) => (
                            <button
                                key={p}
                                onClick={() => goToPage(p)}
                                className={`rounded px-3 py-1 text-white ${
                                    p === meta.currentPage
                                        ? 'bg-blue-600'
                                        : 'bg-gray-700 hover:bg-gray-600'
                                }`}
                            >
                                {p}
                            </button>
                        ))}

                        <button
                            disabled={meta.currentPage === meta.lastPage}
                            onClick={() => goToPage(meta.currentPage + 1)}
                            className="rounded bg-gray-700 px-3 py-1 text-white disabled:opacity-40 hover:bg-gray-600"
                        >
                            Suivant →
                        </button>
                    </div>
                )}

                {/* SECTION : RAPPORT OUVERT */}
                <div className="mt-8">
                    {loadingReport && <p>Chargement du rapport…</p>}
                    {reportError && (
                        <p className="text-red-500">Erreur: {reportError}</p>
                    )}

                    {selectedReport && (
                        <div>
                            <div className="flex">
                                <h2 className="mb-4 text-xl font-bold">
                                    Rapport — {selectedReport.url}
                                </h2>

                                {selectedReport &&
                                selectedReport?.type === 'negatif' ? (
                                    <button
                                        onClick={() =>
                                            openReport(reportId, false)
                                        }
                                        className="mb-4 ml-4 rounded bg-green-600 px-3 py-1 text-white hover:bg-green-500"
                                    >
                                        <i className="fas fa-eye mr-2"></i>
                                        Voir les points conformes
                                    </button>
                                ) : (
                                    <button
                                        onClick={() =>
                                            openReport(reportId, true)
                                        }
                                        className="mb-4 ml-4 rounded bg-green-600 px-3 py-1 text-white hover:bg-green-500"
                                    >
                                        <i className="fas fa-eye mr-2"></i>
                                        Voir les points à corriger
                                    </button>
                                )}
                            </div>

                            {selectedReport.audits?.length === 0 && (
                                <p>Aucun problème trouvé.</p>
                            )}

                            {selectedReport.audits.length > 0 && (() => {
                                const totalAudits = selectedReport.audits.length;
                                const lastAuditPage = Math.ceil(totalAudits / AUDITS_PER_PAGE);
                                const start = (auditPage - 1) * AUDITS_PER_PAGE;
                                const pageAudits = selectedReport.audits.slice(start, start + AUDITS_PER_PAGE);

                                return (
                                    <>
                                        <p className="mb-4 text-sm text-gray-400">
                                            {totalAudits} items — page {auditPage}/{lastAuditPage}
                                        </p>

                                        {selectedReport.type === 'negatif' &&
                                            pageAudits.map((audit, i) => (
                                                <SeoNegatifItem
                                                    key={start + i}
                                                    audit={audit as NegatifAudit}
                                                    seoJobId={reportId}
                                                />
                                            ))}

                                        {selectedReport.type === 'positif' &&
                                            pageAudits.map((audit, i) => (
                                                <SeoPositifItem
                                                    key={start + i}
                                                    audit={audit as PositifAudit}
                                                />
                                            ))}

                                        {lastAuditPage > 1 && (
                                            <div className="mt-6 flex items-center justify-center gap-2">
                                                <button
                                                    disabled={auditPage === 1}
                                                    onClick={() => { setAuditPage(p => p - 1); window.scrollTo(0, 0); }}
                                                    className="rounded bg-gray-700 px-3 py-1 text-white disabled:opacity-40 hover:bg-gray-600"
                                                >
                                                    ← Précédent
                                                </button>

                                                {Array.from({ length: lastAuditPage }, (_, i) => i + 1).map((p) => (
                                                    <button
                                                        key={p}
                                                        onClick={() => { setAuditPage(p); window.scrollTo(0, 0); }}
                                                        className={`rounded px-3 py-1 text-white ${
                                                            p === auditPage ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                                                        }`}
                                                    >
                                                        {p}
                                                    </button>
                                                ))}

                                                <button
                                                    disabled={auditPage === lastAuditPage}
                                                    onClick={() => { setAuditPage(p => p + 1); window.scrollTo(0, 0); }}
                                                    className="rounded bg-gray-700 px-3 py-1 text-white disabled:opacity-40 hover:bg-gray-600"
                                                >
                                                    Suivant →
                                                </button>
                                            </div>
                                        )}
                                    </>
                                );
                            })()}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
