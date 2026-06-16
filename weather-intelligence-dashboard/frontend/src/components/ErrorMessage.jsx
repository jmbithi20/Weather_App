import { AlertTriangle } from "lucide-react";

export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200">
      <AlertTriangle className="mt-0.5 shrink-0" size={20} aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
