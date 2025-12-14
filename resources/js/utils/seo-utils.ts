export const priorityColors: Record<string, string> = {
    CRITIQUE: 'bg-red-600',
    ÉLEVÉE: 'bg-red-600',
    MOYENNE: 'bg-yellow-600',
    Faible: 'bg-gray-600',
    FAIBLE: 'bg-green-600',
};

export const difficultyBackgroundColors: Record<string, string> = {
    Difficile: 'bg-red-500',
    Moyenne: 'bg-yellow-500',
    Facile: 'bg-green-500',
};

export const difficultyColors: Record<string, string> = {
    Difficile: 'text-red-500',
    Moyenne: 'text-yellow-500',
    Facile: 'text-green-500',
};

export const cleanList = (list?: string[]): string[] => {
    if (!list) return [];

    const text = list.join(' ').replace(/\r?\n/g, ' ').trim();
    const items: string[] = [];
    const regex = /(?:\d+[.)]\s+)(.*?)(?=(?:\d+[.)]\s+|$))/gs;

    let match;
    while ((match = regex.exec(text)) !== null) {
        const item = match[1].trim();
        if (item && item.toLowerCase() !== 'n/a') {
            items.push(item);
        }
    }

    if (items.length === 0 && text) {
        items.push(text);
    }

    return Array.from(new Set(items));
};

export const cleanMultilineText = (txt?: string) =>
    txt
        ?.split('\n')
        ?.map((line) => line.trim())
        ?.filter(Boolean)
        ?.filter((line, i, arr) => arr.indexOf(line) === i) ?? [];

export const hasContent = (children: React.ReactNode): boolean => {
    if (children === '[]') return false;

    return true;
};

export const parseArrayString = (input: string): string[] => {
    if (!input || typeof input !== 'string') return [];

    const trimmed = input.trim();

    if (!trimmed.startsWith('[') || !trimmed.endsWith(']')) {
        return [];
    }

    try {
        const parsed = JSON.parse(trimmed);

        if (!Array.isArray(parsed)) return [];

        return parsed
            .filter(
                (item) => typeof item === 'string' && item.trim().length > 0,
            )
            .map((item) => item.trim());
    } catch {
        return [];
    }
};

export const scoreToNumber = (
    score: string | number | undefined,
): number | null => {
    if (typeof score === 'number') return score;

    if (typeof score === 'string') {
        const parsed = Number(score.split('/')[0]);
        return Number.isFinite(parsed) ? parsed : null;
    }

    return null;
};
