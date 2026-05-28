import { ErrorForm } from "@/components/errors/ErrorForm";
import { AppLayout } from "@/components/layout/AppLayout";

export default function CreateErrorPage() {
  return (
    <AppLayout>
      <div className="pageTitle">
        <p className="eyebrow">Create</p>
        <h2>エラー登録</h2>
        <p>エラー内容、予想原因、対処方法、解消結果をまとめて保存します。</p>
      </div>
      <ErrorForm mode="create" />
    </AppLayout>
  );
}
