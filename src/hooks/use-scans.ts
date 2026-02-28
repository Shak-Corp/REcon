import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { InsertScan, Scan } from "@shared/schema";
import { z } from "zod";

// Fallback error parsing
const parseError = async (res: Response) => {
  try {
    const data = await res.json();
    return new Error(data.message || "An error occurred");
  } catch {
    return new Error(`Error: ${res.status}`);
  }
};

export function useScans() {
  return useQuery({
    queryKey: [api.scans.list.path],
    queryFn: async () => {
      const res = await fetch(api.scans.list.path, { credentials: "include" });
      if (res.status === 401) throw new Error("Unauthorized");
      if (!res.ok) throw await parseError(res);
      // In a real scenario we use the zod schema, but we'll cast safely for the UI
      return (await res.json()) as Scan[];
    },
  });
}

export function useScan(id: number) {
  return useQuery({
    queryKey: [api.scans.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.scans.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (res.status === 401) throw new Error("Unauthorized");
      if (!res.ok) throw await parseError(res);
      return (await res.json()) as Scan;
    },
    enabled: !!id,
  });
}

export function useCreateScan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertScan) => {
      const res = await fetch(api.scans.create.path, {
        method: api.scans.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) throw await parseError(res);
      return (await res.json()) as Scan;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.scans.list.path] });
    },
  });
}

export function useDeleteScan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.scans.delete.path, { id });
      const res = await fetch(url, { 
        method: api.scans.delete.method,
        credentials: "include" 
      });
      
      if (!res.ok && res.status !== 404) throw await parseError(res);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.scans.list.path] });
    },
  });
}
