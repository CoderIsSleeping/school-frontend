import { downloadUrl } from "@/lib/api";

/** View and download buttons for a PDF, whether uploaded or shipped with the site. */
export function PdfLinks({ url, what }: { url: string; what: string }) {
  return (
    <div className="button-row">
      <a className="button solid" href={url} target="_blank" rel="noreferrer">
        View {what}
      </a>
      <a className="button" href={downloadUrl(url)} download>
        Download PDF
      </a>
    </div>
  );
}
