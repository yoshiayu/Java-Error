"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createError, updateError } from "@/lib/errorStorage";
import { ERROR_CATEGORIES, ERROR_STATUSES, ErrorRecord, ErrorRecordInput } from "@/types/error";

type ErrorFormProps = {
  initialValue?: ErrorRecord;
  mode: "create" | "edit";
};

const emptyForm: ErrorRecordInput = {
  title: "",
  message: "",
  environment: "",
  category: "Java",
  meaning: "",
  expectedCause: "",
  solution: "",
  resultMemo: "",
  status: "未解消",
  alternativeSolution: "",
  note: ""
};

export function ErrorForm({ initialValue, mode }: ErrorFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<ErrorRecordInput>(
    initialValue
      ? {
          title: initialValue.title,
          message: initialValue.message,
          environment: initialValue.environment,
          category: initialValue.category,
          meaning: initialValue.meaning,
          expectedCause: initialValue.expectedCause,
          solution: initialValue.solution,
          resultMemo: initialValue.resultMemo,
          status: initialValue.status,
          alternativeSolution: initialValue.alternativeSolution ?? "",
          note: initialValue.note ?? ""
        }
      : emptyForm
  );

  const updateField = <K extends keyof ErrorRecordInput>(key: K, value: ErrorRecordInput[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (mode === "edit" && initialValue) {
      const updated = updateError(initialValue.id, form);
      router.push(updated ? `/errors/${updated.id}` : "/errors");
      return;
    }

    createError(form);
    router.push("/errors");
  };

  return (
    <form className="formPanel" onSubmit={handleSubmit}>
      <div className="formGrid">
        <label>
          エラータイトル
          <input value={form.title} onChange={(event) => updateField("title", event.target.value)} required placeholder="例：Whitelabel Error Page" />
        </label>
        <label>
          カテゴリ
          <select value={form.category} onChange={(event) => updateField("category", event.target.value as ErrorRecordInput["category"])}>
            {ERROR_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label>
          発生環境
          <input
            value={form.environment}
            onChange={(event) => updateField("environment", event.target.value)}
            placeholder="例：Spring Boot 3.x / Java 17 / PostgreSQL 17 / Windows"
          />
        </label>
        <label>
          解消ステータス
          <select value={form.status} onChange={(event) => updateField("status", event.target.value as ErrorRecordInput["status"])}>
            {ERROR_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        エラーメッセージ
        <textarea
          className="codeInput"
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          required
          rows={5}
          placeholder="コンソールやブラウザに表示されたエラーを貼り付けます"
        />
      </label>

      <label>
        エラーの意味
        <textarea value={form.meaning} onChange={(event) => updateField("meaning", event.target.value)} rows={4} />
      </label>

      <label>
        エラーの予想部分
        <textarea value={form.expectedCause} onChange={(event) => updateField("expectedCause", event.target.value)} rows={4} />
      </label>

      <label>
        エラーの対処方法
        <textarea value={form.solution} onChange={(event) => updateField("solution", event.target.value)} rows={5} />
      </label>

      <label>
        対処結果
        <textarea value={form.resultMemo} onChange={(event) => updateField("resultMemo", event.target.value)} rows={4} />
      </label>

      <label>
        別の方法で解消した場合のメモ
        <textarea value={form.alternativeSolution} onChange={(event) => updateField("alternativeSolution", event.target.value)} rows={3} />
      </label>

      <label>
        備考
        <textarea value={form.note} onChange={(event) => updateField("note", event.target.value)} rows={3} />
      </label>

      <div className="actionRow">
        <button className="button buttonPrimary" type="submit">
          {mode === "edit" ? "更新する" : "保存する"}
        </button>
        <button className="button buttonGhost" type="button" onClick={() => router.back()}>
          戻る
        </button>
      </div>
    </form>
  );
}
