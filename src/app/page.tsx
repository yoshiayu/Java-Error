"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { ErrorCard } from "@/components/errors/ErrorCard";
import { getErrors } from "@/lib/errorStorage";
import { ERROR_CATEGORIES, ErrorRecord } from "@/types/error";

export default function HomePage() {
  const [errors, setErrors] = useState<ErrorRecord[]>([]);

  useEffect(() => {
    setErrors(getErrors());
  }, []);

  const recentErrors = useMemo(() => errors.slice(0, 3), [errors]);
  const featuredCategories = ERROR_CATEGORIES.filter((category) =>
    ["Java", "Spring Boot", "PostgreSQL", "Thymeleaf", "Maven / Gradle"].includes(category)
  );

  return (
    <AppLayout>
      <section className="heroPanel">
        <div>
          <p className="eyebrow">Error knowledge base</p>
          <h2>Java開発のエラーを、原因・対処・解消結果まで一か所で管理します。</h2>
          <p>
            Spring Boot、Servlet/JSP、Thymeleaf、JPA、PostgreSQL、Maven/Gradle の開発中に出たエラーを初心者にも追いやすい形で記録できます。
          </p>
        </div>
        <div className="heroActions">
          <Link className="button buttonPrimary" href="/create">
            エラーを登録する
          </Link>
          <Link className="button buttonSecondary" href="/errors">
            エラー一覧を見る
          </Link>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionTitle">
          <h2>最近登録したエラー</h2>
          <Link href="/errors">すべて見る</Link>
        </div>
        {recentErrors.length === 0 ? <p className="emptyState">登録されたエラーはありません</p> : <div className="errorGrid">{recentErrors.map((error) => <ErrorCard key={error.id} error={error} />)}</div>}
      </section>

      <section className="sectionBlock">
        <div className="sectionTitle">
          <h2>カテゴリ</h2>
        </div>
        <div className="categoryGrid">
          {featuredCategories.map((category) => (
            <div className="categoryCard" key={category}>
              <strong>{category}</strong>
              <span>{errors.filter((error) => error.category === category).length} 件</span>
            </div>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
