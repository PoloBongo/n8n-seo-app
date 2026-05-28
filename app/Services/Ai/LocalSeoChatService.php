<?php

namespace App\Services\Ai;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class LocalSeoChatService
{
    protected string $endpoint;
    protected string $token;
    protected string $model;

    public function __construct()
    {
        $this->endpoint = rtrim(config('ai.ovh_endpoint', ''), '/');
        $this->token    = config('ai.ovh_token', '');
        $this->model    = config('ai.ovh_model', 'Mistral-7B-Instruct-v0.3');
    }

    /**
     * Génère une réponse IA pour un item SEO donné.
     *
     * @param array $item L'item SEO complet (tel que dans ton audit)
     * @param string $userQuestion La question du client sur cet item
     * @return string Réponse IA
     */
    public function ask(array $item, string $userQuestion): string
    {
        $prompt = $this->buildPrompt($item, $userQuestion);

        try {
            $response = Http::timeout(90)
                ->withoutVerifying()
                ->withToken($this->token)
                ->post("{$this->endpoint}/api/openai_compat/v1/chat/completions", [
                    'model'       => $this->model,
                    'messages'    => [
                        ['role' => 'user', 'content' => $prompt],
                    ],
                    'temperature' => 0.7,
                    'max_tokens'  => 1000,
                ]);

            $data = $response->json();

            return $data['choices'][0]['message']['content']
                ?? 'Erreur : réponse inattendue de l\'IA.';

        } catch (\Throwable $e) {
            Log::error('Erreur SeoChatService OVH', [
                'message' => $e->getMessage(),
                'item_id' => $item['id'] ?? null,
            ]);

            return 'Erreur : Impossible de contacter l\'IA : ' . $e->getMessage();
        }
    }

    /**
     * Construit un prompt structuré et optimisé pour l'IA.
     */
    protected function buildPrompt(array $item, string $userQuestion): string
    {
        $titre = $item['titre'] ?? 'Problème SEO';
        $severite = $item['severite'] ?? 'Moyenne';
        $categorie = $item['categorie'] ?? 'SEO';
        $description = $item['descriptionProbleme'] ?? '';
        $causeRacine = $item['causeRacine'] ?? '';
        $impactSEO = $item['impactSEO'] ?? '';
        $impactUtilisateur = $item['impactUtilisateur'] ?? '';
        $difficulte = $item['difficulte'] ?? 'Moyenne';
        $tempsEstime = $item['tempsEstime'] ?? 'Non spécifié';
        $etapesArray = $item['etapesCorrection'] ?? [];
        $etapes = is_array($etapesArray) && count($etapesArray) > 0
            ? "- " . implode("\n- ", $etapesArray)
            : "Aucune étape spécifiée";
        $ressources = $item['ressourcesAffectees'] ?? [];
        $ressourcesStr = is_array($ressources) && count($ressources) > 0
            ? implode(', ', $ressources)
            : 'Non spécifié';
        $fichiers = $item['fichiersAModifier'] ?? [];
        $fichiersStr = is_array($fichiers) && count($fichiers) > 0
            ? implode(', ', $fichiers)
            : 'Non spécifié';
        $competences = $item['competencesRequises'] ?? '';

        return <<<PROMPT
    Tu es un expert SEO technique senior avec 15 ans d'expérience. Ton rôle est d'aider un développeur/SEO à corriger un problème SEO concret.

    📋 CONTEXTE DU PROBLÈME SEO :
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    • Titre : {$titre}
    • Catégorie : {$categorie}
    • Sévérité : {$severite}
    • Difficulté technique : {$difficulte}
    • Temps estimé : {$tempsEstime}

    📝 DESCRIPTION :
    {$description}

    🔍 CAUSE RACINE :
    {$causeRacine}

    📊 IMPACTS :
    • Impact SEO : {$impactSEO}
    • Impact utilisateur : {$impactUtilisateur}

    🛠️ RESSOURCES AFFECTÉES :
    {$ressourcesStr}

    📁 FICHIERS À MODIFIER :
    {$fichiersStr}

    💡 COMPÉTENCES REQUISES :
    {$competences}

    📋 ÉTAPES DE CORRECTION EXISTANTES :
    {$etapes}

    ❓ QUESTION DE L'UTILISATEUR :
    "{$userQuestion}"

    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    🎯 INSTRUCTIONS STRICTES :
    1. Analyse la question en tenant compte de TOUT le contexte ci-dessus.
    2. Réponds de manière ULTRA-PRATIQUE et ACTIONNABLE, comme si tu parlais à un collègue développeur.
    3. Adapte ton format à la question : utilise du markdown pour les listes, des blocs de code pour les exemples (avec langage spécifié, ex. ```php), des paragraphes pour les explications, etc.
    4. Fournis des exemples de code RÉELS et FONCTIONNELS (pas de placeholder), précis sur les noms de fichiers, lignes de code, outils.
    5. Pense comme un développeur qui doit fix ça MAINTENANT : inclue des étapes, tests, et priorités si pertinent.
    6. Si la question est simple, réponds court ; si complexe, structure avec des sections (ex. Résumé, Explication, Actions, Exemple, Tests).

    ⚠️ RÈGLES ABSOLUES :
    - Réponds de manière naturelle et conversationnelle, sans format JSON forcé.
    - Utilise du markdown pour rendre la réponse lisible (titres avec #, listes, code blocks).
    - Sois concis mais complet – pas de fluff inutile.

    Réponds maintenant de manière adaptée à la question :
    PROMPT;
    }
}