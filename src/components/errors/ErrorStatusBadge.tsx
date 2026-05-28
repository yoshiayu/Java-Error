import { ErrorStatus } from "@/types/error";

type ErrorStatusBadgeProps = {
  status: ErrorStatus;
};

export function ErrorStatusBadge({ status }: ErrorStatusBadgeProps) {
  const className = `statusBadge ${
    status === "解消済み" ? "statusResolved" : status === "別方法で解消" ? "statusAlternative" : "statusOpen"
  }`;

  return <span className={className}>{status}</span>;
}
