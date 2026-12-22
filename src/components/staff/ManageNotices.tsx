"use client";

import { formatDate, type Notice } from "@/lib/api";
import { LoadProblem } from "../LoadState";
import { Pager } from "../Notices";
import { ConfirmButton } from "./ConfirmButton";
import { StaffPage } from "./StaffPage";
import { useManagedList } from "./useManagedList";

export function ManageNotices() {
  return (
    <StaffPage title="Manage notices" adminOnly>
      {() => <List />}
    </StaffPage>
  );
}

function List() {
  const { data, error, busy, page, setPage, load, remove } = useManagedList<"notices", Notice>("notices", 20);
  return (
    <>
      {error && <LoadProblem text={error} onRetry={load} />}
      {!data && !error && <p className="quiet">Loading notices…</p>}
      {data?.items.length === 0 && <p className="quiet">No notices yet. Post one from the dashboard.</p>}
      <ul className="rows">
        {data?.items.map((n) => (
          <li key={n._id}>
            <div>
              <h2>{n.heading}</h2>
              <p>{n.details}</p>
              <time dateTime={n.createdAt}>{formatDate(n.createdAt)}</time>
            </div>
            <ConfirmButton
              label="Delete"
              question="Delete this notice?"
              detail={`“${n.heading}” will be removed from the website for good.`}
              busy={busy === n._id}
              onConfirm={() => remove(n._id)}
            />
          </li>
        ))}
      </ul>
      {data && <Pager page={page} pages={data.pagination.pages} onChange={setPage} />}
    </>
  );
}
