import { ErrorCard } from "@/components/errors/ErrorCard";
import { ErrorRecord } from "@/types/error";

type ErrorListProps = {
  errors: ErrorRecord[];
};

export function ErrorList({ errors }: ErrorListProps) {
  if (errors.length === 0) {
    return <p className="emptyState">登録されたエラーはありません</p>;
  }

  return (
    <div className="errorGrid">
      {errors.map((error) => (
        <ErrorCard key={error.id} error={error} />
      ))}
    </div>
  );
}
