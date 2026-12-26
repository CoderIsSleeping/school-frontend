"use client";

import { useCallback, useEffect, useState } from "react";
import { api, errorText, type Pagination } from "@/lib/api";
import { onNoticesChange } from "@/lib/liveNotices";

/** A page of notices or photos that an admin can delete from. Never cached, so it always shows the real state. */
export function useManagedList<K extends "notices" | "images", T extends { _id: string }>(kind: K, limit: number) {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ items: T[]; pagination: Pagination } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await api<Record<K, T[]> & { pagination: Pagination }>(`/${kind}/all?page=${page}&limit=${limit}`);
      if (!res[kind].length && page > 1) return setPage(page - 1); // deleted the last one on this page
      setData({ items: res[kind], pagination: res.pagination });
      setError("");
    } catch (e) {
      setError(errorText(e));
    }
  }, [kind, limit, page]);

  useEffect(() => {
    const start = async () => load();
    start();
  }, [load]);

  useEffect(() => (kind === "notices" ? onNoticesChange(load) : undefined), [kind, load]);

  const remove = async (id: string) => {
    setBusy(id);
    try {
      await api(`/${kind}/${id}`, { method: "DELETE", auth: true });
      await load();
    } catch (e) {
      setError(errorText(e));
    }
    setBusy("");
  };

  return { data, error, busy, page, setPage, load, remove };
}
