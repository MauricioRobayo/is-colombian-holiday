import { twMerge } from "tailwind-merge";

const COLFIRMA_URL = "https://colfirma.com/en";

export function ColfirmaLink({
  className,
  medium,
}: {
  className?: string;
  medium: string;
}) {
  return (
    <a
      href={`${COLFIRMA_URL}?utm_source=iscolombian.holiday&utm_medium=${medium}`}
      className={twMerge("underline", className)}
    >
      Colfirma
    </a>
  );
}
