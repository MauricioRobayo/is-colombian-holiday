import { twMerge } from "tailwind-merge";

export function ColfirmaLink({ className }: { className?: string }) {
  return (
    <a
      href="https://colfirma.com/en"
      className={twMerge("underline", className)}
    >
      Colfirma
    </a>
  );
}
