import Link from "next/link";
import { ErrorStatusBadge } from "@/components/errors/ErrorStatusBadge";
import { ErrorRecord } from "@/types/error";

type ErrorCardProps = {
  error: ErrorRecord;
};

export function ErrorCard({ error }: ErrorCardProps) {
  return (
    <article className="errorCard">
      <div className="cardHeader">
        <div>
          <span className="categoryPill">{error.category}</span>
          <h3>{error.title}</h3>
        </div>
        <ErrorStatusBadge status={error.status} />
      </div>
      <p>{error.meaning || error.message}</p>
      <div className="cardActions">
        <Link className="button buttonSecondary" href={`/errors/${error.id}`}>
          詳細
        </Link>
        <Link className="button buttonGhost" href={`/errors/${error.id}/edit`}>
          編集
        </Link>
      </div>
    </article>
  );
}
