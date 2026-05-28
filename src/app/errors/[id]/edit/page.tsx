"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ErrorForm } from "@/components/errors/ErrorForm";
import { AppLayout } from "@/components/layout/AppLayout";
import { getErrorById } from "@/lib/errorStorage";
import { ErrorRecord } from "@/types/error";

export default function EditErrorPage() {
  const params = useParams<{ id: string }>();
  const [error, setError] = useState<ErrorRecord | undefined>();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setError(getErrorById(params.id));
    setLoaded(true);
  }, [params.id]);

  return (
    <AppLayout>
      {!loaded ? null : error ? (
        <>
          <div className="pageTitle">
            <p className="eyebrow">Edit</p>
            <h2>エラー編集</h2>
            <p>登録済みエラーの内容と解消結果を更新します。</p>
          </div>
          <ErrorForm mode="edit" initialValue={error} />
        </>
      ) : (
        <div className="emptyPanel">
          <h2>対象のエラーが見つかりません</h2>
          <Link className="button buttonSecondary" href="/errors">
            一覧に戻る
          </Link>
        </div>
      )}
    </AppLayout>
  );
}
