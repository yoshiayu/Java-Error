"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ErrorDetail } from "@/components/errors/ErrorDetail";
import { AppLayout } from "@/components/layout/AppLayout";
import { getErrorById } from "@/lib/errorStorage";
import { ErrorRecord } from "@/types/error";

export default function ErrorDetailPage() {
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
        <ErrorDetail error={error} />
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
