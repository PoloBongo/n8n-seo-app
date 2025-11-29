import { useCallback, useEffect, useState } from 'react';

type UseSeoReportsOptions = {
    clientId: number | string;
    token?: string | null;
};

/**
 * useSeoReports
 * @param {Object} opts
 *   - clientId: number|string
 *   - token: optional auth token (Bearer)
 */
export default function useSeoReports({
    clientId,
    token = null,
}: UseSeoReportsOptions) {
    const [reports, setReports] = useState([]);
    const [loadingList, setLoadingList] = useState(false);
    const [errorList, setErrorList] = useState<string | null>(null);

    const fetchList = useCallback(async () => {
        if (!clientId) return;
        setLoadingList(true);
        setErrorList(null);
        try {
            const url = `/api/seo/reports?user_id=${encodeURIComponent(clientId)}`;
            const res = await fetch(url, {
                headers: token
                    ? { Authorization: `Bearer ${token}` }
                    : undefined,
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            setReports(data);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setErrorList(err.message);
            } else {
                setErrorList(String(err));
            }
        } finally {
            setLoadingList(false);
        }
    }, [clientId, token]);

    const fetchReport = useCallback(
        async (reportId: number) => {
            if (!reportId) throw new Error('reportId required');
            const url = `/api/seo/reports/${reportId}`;
            const res = await fetch(url, {
                headers: token
                    ? { Authorization: `Bearer ${token}` }
                    : undefined,
            });
            if (!res.ok) {
                const text = await res.text();
                throw new Error(
                    `Failed to fetch report ${reportId}: ${res.status} ${text}`,
                );
            }
            return res.json(); // expect parsed JSON { audits: [...] }
        },
        [token],
    );

    useEffect(() => {
        fetchList();
    }, [fetchList]);

    return {
        reports,
        loadingList,
        errorList,
        refreshList: fetchList,
        fetchReport,
    };
}
