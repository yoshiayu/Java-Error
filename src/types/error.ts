export type ErrorCategory =
  | "Java"
  | "Spring Boot"
  | "Thymeleaf"
  | "JPA / Hibernate"
  | "PostgreSQL"
  | "Maven / Gradle"
  | "HTML / CSS"
  | "JavaScript"
  | "Git / GitHub"
  | "その他";

export type ErrorStatus = "未解消" | "解消済み" | "別方法で解消";

export type ErrorRecord = {
  id: string;
  title: string;
  message: string;
  environment: string;
  category: ErrorCategory;
  meaning: string;
  expectedCause: string;
  solution: string;
  resultMemo: string;
  status: ErrorStatus;
  alternativeSolution?: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
};

export type ErrorRecordInput = Omit<ErrorRecord, "id" | "createdAt" | "updatedAt">;

export const ERROR_CATEGORIES: ErrorCategory[] = [
  "Java",
  "Spring Boot",
  "Thymeleaf",
  "JPA / Hibernate",
  "PostgreSQL",
  "Maven / Gradle",
  "HTML / CSS",
  "JavaScript",
  "Git / GitHub",
  "その他"
];

export const ERROR_STATUSES: ErrorStatus[] = ["未解消", "解消済み", "別方法で解消"];
