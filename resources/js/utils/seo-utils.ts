interface HasItemsOrChildren {
    items?: unknown[];
    children?: unknown;
}

export const priorityColors: Record<string, string> = {
    Critique: 'bg-red-600',
    Haute: 'bg-yellow-600',
    Faible: 'bg-gray-600',
};

export const difficultyColors: Record<string, string> = {
    Difficile: 'text-red-500',
    Moyen: 'text-yellow-500',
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

export const hasContent = (value: unknown): boolean => {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string' && value.trim() === '') return false;
    if (Array.isArray(value) && value.length === 0) return false;

    if (typeof value === 'object') {
        const v = value as { $$typeof?: symbol; props?: HasItemsOrChildren };
        if (v.$$typeof) {
            const props = v.props ?? {};

            if (props.items) {
                return Array.isArray(props.items) && props.items.length > 0;
            }

            const inner = props.children;

            if (inner === undefined || inner === null) return false;
            if (typeof inner === 'string' && inner.trim() === '') return false;
            if (Array.isArray(inner) && inner.length === 0) return false;

            return true;
        }
        if (Object.keys(value).length === 0) return false;
        return true;
    }

    return true;
};
