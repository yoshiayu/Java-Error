import { ERROR_CATEGORIES, ERROR_STATUSES, ErrorCategory, ErrorStatus } from "@/types/error";

type ErrorSearchBoxProps = {
  keyword: string;
  category: ErrorCategory | "すべて";
  status: ErrorStatus | "すべて";
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: ErrorCategory | "すべて") => void;
  onStatusChange: (value: ErrorStatus | "すべて") => void;
};

export function ErrorSearchBox({
  keyword,
  category,
  status,
  onKeywordChange,
  onCategoryChange,
  onStatusChange
}: ErrorSearchBoxProps) {
  return (
    <section className="filterPanel" aria-label="エラー検索">
      <label>
        キーワード検索
        <input
          value={keyword}
          onChange={(event) => onKeywordChange(event.target.value)}
          placeholder="タイトル、メッセージ、原因、対処方法で検索"
        />
      </label>
      <label>
        カテゴリ
        <select value={category} onChange={(event) => onCategoryChange(event.target.value as ErrorCategory | "すべて")}>
          <option value="すべて">すべて</option>
          {ERROR_CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label>
        解消ステータス
        <select value={status} onChange={(event) => onStatusChange(event.target.value as ErrorStatus | "すべて")}>
          <option value="すべて">すべて</option>
          {ERROR_STATUSES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
    </section>
  );
}
