export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export type Pagination = { page: number; limit: number; total: number; pages: number };
export type PdfFile = { url: string; name: string };
export type Notice = {
  _id: string;
  heading: string;
  details: string;
  category?: "general" | "examination"; // missing on notices from before categories existed
  attachment?: PdfFile;
  createdAt: string;
};
export type ClassDocument = { _id: string; type: "syllabus" | "timetable"; className: string; file: PdfFile; updatedAt: string };
export type GalleryImage = { _id: string; cloudinaryUrl: string; createdAt: string };
export type User = { _id: string; name?: string; email?: string; username: string; role: "admin" | "teacher" };
export type NoticesResponse = { notices: Notice[]; pagination: Pagination };
export type DocumentsResponse = { documents: ClassDocument[] };
export type ImagesResponse = { images: GalleryImage[]; pagination: Pagination };

/** status 0 means the server could not be reached at all. */
export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

const TOKEN_KEY = "token";
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token: string) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem("user");
};

type Options = { method?: string; json?: unknown; form?: FormData; auth?: boolean };

export async function api<T>(path: string, { method = "GET", json, form, auth }: Options = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (json) headers["Content-Type"] = "application/json";
  if (auth) headers.Authorization = `Bearer ${getToken() ?? ""}`;

  let res: Response;
  try {
    res = await fetch(`${API_URL}/api${path}`, { method, headers, body: form ?? (json ? JSON.stringify(json) : undefined) });
  } catch {
    throw new ApiError("Couldn't reach the school server. Check your connection and try again.", 0);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    throw new ApiError(data?.message ?? "The server didn't accept that. Try again in a moment.", res.status);
  }
  return data as T;
}

export const errorText = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong. Try again.");

/** Ask Cloudinary for a small modern-format copy instead of the full upload. */
export const sizedImage = (url: string, width: number) =>
  url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);

/** Ask Cloudinary to send the file as a download. Files on our own site are left alone. */
export const downloadUrl = (url: string) => url.replace("/raw/upload/", "/raw/upload/fl_attachment/");

/** Why a chosen file can't be uploaded, or null if it can. The limit matches the server's. */
export function pdfProblem(file: File) {
  if (file.type !== "application/pdf") return "Choose a PDF file.";
  if (file.size > 10 * 1024 * 1024) return "That PDF is larger than 10 MB. Scan it at a lower quality and try again.";
  return null;
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
