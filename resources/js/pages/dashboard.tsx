import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import axios from 'axios';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

interface ReportStats {
    globalScore: number | null;
    issuesToFix: number | null;
    critical: number | null;
    potentialPercent: number | null;
}

interface ReportData {
    url: string | null;
    file_name: string | null;
}

interface Report {
    id: string;
    file_name: string;
    url: string;
    stats: ReportStats;
    report: ReportData;
}

export default function Dashboard() {
    const [lastReport, setLastReport] = useState<Report | null>(null);
    const [metrics, setMetrics] = useState<ReportStats>({
        globalScore: null,
        issuesToFix: null,
        critical: null,
        potentialPercent: null,
    });

    useEffect(() => {
        axios
            .get<Report>('/seo/last-report')
            .then(async (response) => {
                const report = response.data;
                if (!report) return;
                setLastReport(report);
                setMetrics(report.stats ?? { globalScore: null, issuesToFix: null, critical: null, potentialPercent: null });
            })
            .catch((err) =>
                console.error('Erreur récupération rapport SEO :', err),
            );
    }, []);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="AppLayout min-h-screen bg-(--background-gray-900) transition-colors duration-300">
                {/* Header */}
                <header className="border-b border-gray-800 bg-(--background-gray-800) shadow-sm">
                    <div className="container mx-auto flex items-center justify-between px-4 py-4">
                        <div className="flex items-center space-x-3">
                            <i className="fas fa-chart-line text-2xl text-primary dark:text-blue-400"></i>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                Dernier Rapport SEO Détaillé :{' '}
                                {lastReport?.report?.file_name ?? 'N/A'}
                            </h1>
                        </div>
                        <div className="flex items-center space-x-4">
                            <a
                                href={lastReport?.report?.url ?? '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg bg-primary px-4 py-2 text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700"
                            >
                                <i className="fas fa-download mr-2"></i>
                                Exporter
                            </a>
                            <button className="dark:border-dark-600 dark:hover:bg-dark-700 rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300">
                                <i className="fas fa-cog mr-2"></i>
                                Paramètres
                            </button>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="container mx-auto px-4 py-8">
                    {/* Summary Cards */}
                    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-4">
                        {/* Score Global */}
                        <div className="border-success rounded-lg border-l-4 bg-(--background-gray-800) p-6 shadow-sm dark:border-green-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Score Global
                                    </p>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {metrics.globalScore != null
                                            ? metrics.globalScore + '%'
                                            : 'N/A'}
                                    </p>
                                </div>
                                <i className="fas fa-trophy text-success text-2xl dark:text-green-400"></i>
                            </div>
                        </div>

                        {/* Problèmes à Corriger */}
                        <div className="border-warning rounded-lg border-l-4 bg-(--background-gray-800) p-6 shadow-sm dark:border-yellow-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Problèmes à Corriger
                                    </p>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {metrics.issuesToFix != null
                                            ? metrics.issuesToFix
                                            : 'N/A'}
                                    </p>
                                </div>
                                <i className="fas fa-exclamation-triangle text-warning text-2xl dark:text-yellow-400"></i>
                            </div>
                        </div>

                        {/* Critiques */}
                        <div className="border-danger rounded-lg border-l-4 bg-(--background-gray-800) p-6 shadow-sm dark:border-red-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Critiques
                                    </p>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {metrics.critical != null
                                            ? metrics.critical
                                            : 'N/A'}
                                    </p>
                                </div>
                                <i className="fas fa-fire text-danger text-2xl dark:text-red-400"></i>
                            </div>
                        </div>

                        {/* Gain Potentiel */}
                        <div className="border-info rounded-lg border-l-4 bg-(--background-gray-800) p-6 shadow-sm dark:border-blue-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Gain Potentiel
                                    </p>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {metrics.potentialPercent != null
                                            ? metrics.potentialPercent + '%'
                                            : 'N/A'}
                                    </p>
                                </div>
                                <i className="fas fa-chart-line text-info text-2xl dark:text-blue-400"></i>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Perfect Score Section --> */}
                    <div className="bg-success/10 border-success/20 mb-8 rounded-lg border p-6 transition-colors duration-300 dark:border-green-500/20 dark:bg-green-500/10">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <i className="fas fa-check-circle text-success text-2xl dark:text-green-400"></i>
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        Items Parfaits
                                    </h2>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Ces items ont atteint le score maximum
                                        de 100%
                                    </p>
                                </div>
                            </div>
                            <button className="bg-success rounded-lg px-4 py-2 text-white transition-colors hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700">
                                <i className="fas fa-eye mr-2"></i>Consulter les
                                Rapports
                            </button>
                        </div>
                    </div>

                    {/* <!-- SEO Items Grid --> */}
                    <div className="space-y-6" id="seoItemsContainer">
                        <div className="overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-sm transition-colors duration-300">
                            <div className="border-b border-gray-700 bg-gray-700 px-6 py-4 transition-colors duration-300">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <span className="bg-danger rounded-full px-3 py-1 text-sm font-medium text-white dark:bg-red-600">
                                            Critique
                                        </span>
                                        <span className="bg-warning rounded-full px-3 py-1 text-sm font-medium text-white dark:bg-yellow-600">
                                            Haute Priorité
                                        </span>
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            Catégorie: Performance
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <span className="text-danger text-lg font-semibold dark:text-red-400">
                                            Score: 45%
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
                                                Temps de Chargement des Images
                                            </h3>
                                            <div className="mb-4 flex items-center space-x-4">
                                                <div className="flex-1">
                                                    <div className="mb-1 flex justify-between text-sm text-gray-600 dark:text-gray-400">
                                                        <span>Actuel: 45%</span>
                                                        <span>
                                                            Objectif: 100%
                                                        </span>
                                                    </div>
                                                    <div className="dark:bg-dark-600 h-2 w-full rounded-full bg-gray-200">
                                                        <div
                                                            className="bg-danger h-2 rounded-full dark:bg-red-500"
                                                            style={{
                                                                width: '45%',
                                                            }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-danger text-sm dark:text-red-400">
                                                        Écart: -55%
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
                                                    Élevé
                                                </p>
                                            </div>
                                            <div className="rounded-lg bg-gray-700 p-4 transition-colors duration-300">
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Impact SEO
                                                </p>
                                                <p className="font-semibold text-gray-900 dark:text-white">
                                                    Critique
                                                </p>
                                            </div>
                                        </div>

                                        <div>
                                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                                Description du Problème
                                            </h4>
                                            <p className="text-gray-700 dark:text-gray-300">
                                                Les images ne sont pas
                                                optimisées pour le web, ce qui
                                                ralentit considérablement le
                                                temps de chargement des pages.
                                            </p>
                                        </div>

                                        <div>
                                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                                Cause Racine
                                            </h4>
                                            <p className="text-gray-700 dark:text-gray-300">
                                                Absence de compression et de
                                                format WebP, tailles d"images
                                                non adaptées.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="rounded-lg bg-gray-700 p-4 transition-colors duration-300">
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Ressources Affectées
                                                </p>
                                                <p className="font-semibold text-gray-900 dark:text-white">
                                                    156 pages
                                                </p>
                                            </div>
                                            <div className="rounded-lg bg-gray-700 p-4 transition-colors duration-300">
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Temps Estimé
                                                </p>
                                                <p className="font-semibold text-gray-900 dark:text-white">
                                                    2-3 heures
                                                </p>
                                            </div>
                                        </div>

                                        <div>
                                            <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                                Quick Fix
                                            </h4>
                                            <p className="text-gray-700 dark:text-gray-300">
                                                Implémenter le lazy loading et
                                                convertir les images en WebP.
                                            </p>
                                        </div>

                                        <div className="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-yellow-500/20 dark:bg-yellow-500/10">
                                            <h4 className="text-warning mb-2 font-semibold dark:text-yellow-400">
                                                Avertissements
                                            </h4>
                                            <p className="text-gray-700 dark:text-gray-300">
                                                Vérifier la compatibilité WebP
                                                avec les navigateurs cibles.
                                            </p>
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
                                                    <li>
                                                        Analyser les images
                                                        existantes
                                                    </li>
                                                    <li>
                                                        Configurer la conversion
                                                        WebP
                                                    </li>
                                                    <li>
                                                        Implémenter le lazy
                                                        loading
                                                    </li>
                                                </ul>
                                            </div>
                                            <div>
                                                <h5 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                                    Fichiers à Modifier
                                                </h5>
                                                <p className="text-gray-700 dark:text-gray-300">
                                                    .htaccess, configuration
                                                    serveur, templates d"images
                                                </p>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div>
                                                <h5 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                                    Compétences Requises
                                                </h5>
                                                <p className="text-gray-700 dark:text-gray-300">
                                                    Développement frontend,
                                                    optimisation web
                                                </p>
                                            </div>
                                            <div>
                                                <h5 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                                    Outils de Validation
                                                </h5>
                                                <p className="text-gray-700 dark:text-gray-300">
                                                    Google PageSpeed Insights,
                                                    GTmetrix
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
                                                            +15%
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-gray-600 dark:text-gray-400">
                                                            Performance:
                                                        </span>
                                                        <span className="text-success font-semibold dark:text-green-400">
                                                            +40%
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </AppLayout>
    );
}
