"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteError } from "@/lib/errorStorage";
import { ErrorStatusBadge } from "@/components/errors/ErrorStatusBadge";
import { ErrorRecord } from "@/types/error";

type ErrorDetailProps = {
  error: ErrorRecord;
};

const formatDate = (value: string) => new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));

function DetailSection({ title, children, code }: { title: string; children?: React.ReactNode; code?: boolean }) {
  return (
    <section className="detailSection">
      <h3>{title}</h3>
      {code ? <pre className="codeBlock">{children || "未入力"}</pre> : <p>{children || "未入力"}</p>}
    </section>
  );
}

export function ErrorDetail({ error }: ErrorDetailProps) {
  const router = useRouter();

  const handleDelete = () => {
    const confirmed = window.confirm("このエラー記録を削除しますか？");
    if (!confirmed) return;
    deleteError(error.id);
    router.push("/errors");
  };

  return (
    <article className="detailPanel">
      <div className="detailTop">
        <div>
          <span className="categoryPill">{error.category}</span>
          <h2>{error.title}</h2>
          <p className="mutedText">{error.environment}</p>
        </div>
        <ErrorStatusBadge status={error.status} />
      </div>

      <DetailSection title="エラーメッセージ" code>
        {error.message}
      </DetailSection>
      <DetailSection title="エラーの意味">{error.meaning}</DetailSection>
      <DetailSection title="エラーの予想部分">{error.expectedCause}</DetailSection>
      <DetailSection title="対処方法">{error.solution}</DetailSection>
      <DetailSection title="実際に解消できた方法">{error.resultMemo}</DetailSection>
      <DetailSection title="別の方法で解消した場合のメモ">{error.alternativeSolution}</DetailSection>
      <DetailSection title="備考">{error.note}</DetailSection>

      <dl className="metaGrid">
        <div>
          <dt>登録日時</dt>
          <dd>{formatDate(error.createdAt)}</dd>
        </div>
        <div>
          <dt>更新日時</dt>
          <dd>{formatDate(error.updatedAt)}</dd>
        </div>
      </dl>

      <div className="actionRow">
        <Link className="button buttonSecondary" href="/errors">
          一覧に戻る
        </Link>
        <Link className="button buttonPrimary" href={`/errors/${error.id}/edit`}>
          編集
        </Link>
        <button className="button buttonDanger" type="button" onClick={handleDelete}>
          削除
        </button>
      </div>
    </article>
  );
}
