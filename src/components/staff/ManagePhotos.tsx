"use client";

import { formatDate, sizedImage, type GalleryImage } from "@/lib/api";
import { LoadProblem } from "../LoadState";
import { Pager } from "../Notices";
import { ConfirmButton } from "./ConfirmButton";
import { StaffPage } from "./StaffPage";
import { useManagedList } from "./useManagedList";

export function ManagePhotos() {
  return (
    <StaffPage title="Manage photos" adminOnly>
      {() => <Grid />}
    </StaffPage>
  );
}

function Grid() {
  const { data, error, busy, page, setPage, load, remove } = useManagedList<"images", GalleryImage>("images", 10);
  return (
    <>
      {error && <LoadProblem text={error} onRetry={load} />}
      {!data && !error && <p className="quiet">Loading photos…</p>}
      {data?.items.length === 0 && <p className="quiet">No photos yet. Upload some from the dashboard.</p>}
      <ul className="photo-admin">
        {data?.items.map((img) => (
          <li key={img._id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sizedImage(img.cloudinaryUrl, 480)} alt={`Uploaded on ${formatDate(img.createdAt)}`} loading="lazy" />
            <div>
              <time dateTime={img.createdAt}>{formatDate(img.createdAt)}</time>
              <ConfirmButton
                label="Delete"
                question="Delete this photo?"
                detail="It will be removed from the website for good."
                busy={busy === img._id}
                onConfirm={() => remove(img._id)}
              />
            </div>
          </li>
        ))}
      </ul>
      {data && <Pager page={page} pages={data.pagination.pages} onChange={setPage} />}
    </>
  );
}
