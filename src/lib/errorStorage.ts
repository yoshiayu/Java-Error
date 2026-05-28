"use client";

import { mockErrors } from "@/data/mockErrors";
import { ErrorRecord, ErrorRecordInput } from "@/types/error";

const STORAGE_KEY = "java-error-resolver-errors";

const isBrowser = () => typeof window !== "undefined";

const sortByUpdatedAt = (errors: ErrorRecord[]) =>
  [...errors].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

const saveErrors = (errors: ErrorRecord[]) => {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(errors));
};

const createId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `error-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export const getErrors = (): ErrorRecord[] => {
  if (!isBrowser()) return mockErrors;

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    saveErrors(mockErrors);
    return sortByUpdatedAt(mockErrors);
  }

  try {
    const parsed = JSON.parse(saved) as ErrorRecord[];
    return sortByUpdatedAt(parsed);
  } catch {
    saveErrors(mockErrors);
    return sortByUpdatedAt(mockErrors);
  }
};

export const getErrorById = (id: string): ErrorRecord | undefined => {
  return getErrors().find((error) => error.id === id);
};

export const createError = (error: ErrorRecordInput): ErrorRecord => {
  const now = new Date().toISOString();
  const newError: ErrorRecord = {
    ...error,
    id: createId(),
    createdAt: now,
    updatedAt: now
  };
  saveErrors([newError, ...getErrors()]);
  return newError;
};

export const updateError = (id: string, error: ErrorRecordInput): ErrorRecord | undefined => {
  const errors = getErrors();
  const target = errors.find((item) => item.id === id);
  if (!target) return undefined;

  const updated: ErrorRecord = {
    ...target,
    ...error,
    id,
    createdAt: target.createdAt,
    updatedAt: new Date().toISOString()
  };

  saveErrors(errors.map((item) => (item.id === id ? updated : item)));
  return updated;
};

export const deleteError = (id: string): void => {
  saveErrors(getErrors().filter((error) => error.id !== id));
};
