import { useCallback, useEffect, useState } from 'react';

type UseSeoReportsOptions = {
    clientId: number | string;
    token?: string | null;
    perPage?: number;
};

type PaginatedMeta = {
    currentPage: number;
    lastPage: number;
    total: number;
    perPage: number;
};

export default function useSeoReports({
    clientId,
    token = null,
    perPage = 6,
}: UseSeoReportsOptions) {
    const [reports, setReports] = useState([]);
    const [loadingList, setLoadingList] = useState(false);
    const [errorList, setErrorList] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [meta, setMeta] = useState<PaginatedMeta>({
        currentPage: 1,
        lastPage: 1,
        total: 0,
        perPage,
    });

    const fetchList = useCallback(async (pageNum = 1) => {
        if (!clientId) return;
        setLoadingList(true);
        setErrorList(null);
        try {
            const url = `/api/seo/reports?user_id=${encodeURIComponent(clientId)}&page=${pageNum}&per_page=${perPage}`;
            const res = await fetch(url, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            setReports(data.data);
            setMeta({
                currentPage: data.current_page,
                lastPage: data.last_page,
                total: data.total,
                perPage: data.per_page,
            });
            setPage(pageNum);
        } catch (err: unknown) {
            setErrorList(err instanceof Error ? err.message : String(err));
        } finally {
            setLoadingList(false);
        }
    }, [clientId, token, perPage]);

    const fetchReport = useCallback(
        async (reportId: number) => {
            if (!reportId) throw new Error('reportId required');
            const url = `/api/seo/reports/${reportId}`;
            const res = await fetch(url, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });
            if (!res.ok) {
                const text = await res.text();
                throw new Error(`Failed to fetch report ${reportId}: ${res.status} ${text}`);
            }
            return res.json();
        },
        [token],
    );

    useEffect(() => {
        fetchList(1);
    }, [fetchList]);

    return {
        reports,
        loadingList,
        errorList,
        meta,
        page,
        goToPage: (p: number) => fetchList(p),
        refreshList: () => fetchList(page),
        fetchReport,
    };
}
