import { PositifAudit } from '@/types/seo';
import { useState } from 'react';
import SeoList, { parseSeoList } from '../seo-item/lists';
import SeoSection from '../seo-item/section';
import SeoHeader from './header';

export default function SeoPositifItem({
    audit = {},
}: {
    audit?: PositifAudit;
}) {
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
    const [isOpen, setIsOpen] = useState<boolean>(true);

    // Nettoyage
    const cleanStrengths = parseSeoList(strengths);

    return (
        <div className="mb-8 overflow-x-hidden overflow-y-auto rounded-lg border border-gray-700 bg-gray-800 shadow-sm">
            <SeoHeader
                categorie={categorie}
                scoreActuel="100"
                isOpen={isOpen}
                onToggle={() => setIsOpen(!isOpen)}
            />
            <div
                className={`overflow-x-hidden overflow-y-auto p-6 transition-[max-height,opacity,padding] duration-300 ${
                    isOpen
                        ? 'max-h-[2000px] py-6 opacity-100'
                        : 'max-h-0 py-0 opacity-0'
                }`}
            >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    <div className="space-y-6">
                        <div>
                            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                                {titre || 'Tire Inconnue'}
                            </h3>
                            <div className="mb-4 flex items-center space-x-4">
                                <div className="flex-1">
                                    <div className="mb-1 flex justify-between text-sm text-gray-600 dark:text-gray-400">
                                        <span>Actuel: {scoreActuel}%</span>
                                        <span>Objectif: {scoreActuel}%</span>
                                    </div>
                                    <div className="dark:bg-dark-600 h-2 w-full rounded-full bg-green-600">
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

                        <SeoSection
                            title="Message"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {message}
                        </SeoSection>

                        <SeoSection
                            title="Forces"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                        >
                            <SeoList items={cleanStrengths} />
                        </SeoSection>

                        <SeoSection
                            title="Pourquoi c'est parfait ?"
                            balise="h4"
                            divClassName=""
                            TagClassName="mb-2 font-semibold text-gray-900 dark:text-white"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {whyItIsPerfect}
                        </SeoSection>
                    </div>

                    <div className="space-y-6">
                        <SeoSection
                            title="Meilleures pratiques respectées"
                            balise="h4"
                            divClassName="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-green-500/20 dark:bg-green-500/10"
                            TagClassName="text-warning mb-2 font-semibold dark:text-green-400"
                            pClassName="text-gray-700 dark:text-gray-300"
                        >
                            {bestPracticesRespected}
                        </SeoSection>

                        <SeoSection
                            title="Conseils pour maintenir son score"
                            balise="h4"
                            divClassName="bg-warning/10 border-warning/20 rounded-lg border p-4 transition-colors duration-300 dark:border-blue-500/20 dark:bg-blue-500/10"
                            TagClassName="text-warning mb-2 font-semibold dark:text-blue-400"
                        >
                            {adviceForMaintainingScore}
                        </SeoSection>
                    </div>
                </div>
            </div>
        </div>
    );
}
