import { useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * URL-synced pagination hook.
 * Reads/writes `page` query param so filters survive refresh.
 */
export const usePagination = ({ defaultPage = 1, pageSize = 12 } = {}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parseInt(searchParams.get('page') || String(defaultPage), 10);

  const setPage = useCallback(
    (newPage) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set('page', String(newPage));
        return next;
      });
    },
    [setSearchParams]
  );

  const nextPage = useCallback(() => setPage(page + 1), [page, setPage]);
  const prevPage = useCallback(() => setPage(Math.max(1, page - 1)), [page, setPage]);
  const reset    = useCallback(() => setPage(1), [setPage]);

  return { page, pageSize, setPage, nextPage, prevPage, reset };
};
