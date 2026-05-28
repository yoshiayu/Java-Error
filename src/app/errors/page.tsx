"use client";

import { useEffect, useMemo, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { ErrorList } from "@/components/errors/ErrorList";
import { ErrorSearchBox } from "@/components/errors/ErrorSearchBox";
import { getErrors } from "@/lib/errorStorage";
import { ErrorCategory, ErrorRecord, ErrorStatus } from "@/types/error";

export default function ErrorsPage() {
  const [errors, setErrors] = useState<ErrorRecord[]>([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<ErrorCategory | "すべて">("すべて");
  const [status, setStatus] = useState<ErrorStatus | "すべて">("すべて");

  useEffect(() => {
    setErrors(getErrors());
  }, []);

  const filteredErrors = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();
    return errors.filter((error) => {
      const keywordMatched =
        normalizedKeyword.length === 0 ||
        [error.title, error.message, error.meaning, error.expectedCause, error.solution, error.resultMemo, error.environment]
          .join(" ")
          .toLowerCase()
          .includes(normalizedKeyword);
      const categoryMatched = category === "すべて" || error.category === category;
      const statusMatched = status === "すべて" || error.status === status;
      return keywordMatched && categoryMatched && statusMatched;
    });
  }, [category, errors, keyword, status]);

  return (
    <AppLayout>
      <div className="pageTitle">
        <p className="eyebrow">Errors</p>
        <h2>エラー一覧</h2>
        <p>登録済みエラーを検索し、カテゴリや解消ステータスで絞り込めます。</p>
      </div>
      <ErrorSearchBox
        keyword={keyword}
        category={category}
        status={status}
        onKeywordChange={setKeyword}
        onCategoryChange={setCategory}
        onStatusChange={setStatus}
      />
      <ErrorList errors={filteredErrors} />
    </AppLayout>
  );
}
