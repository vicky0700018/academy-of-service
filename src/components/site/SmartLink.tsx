import { useRouter } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Link whose address comes from editable content: in-app paths navigate without a reload. */
export function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const router = useRouter();
  const target = href.trim() || "/";
  if (!target.startsWith("/")) {
    return (
      <a href={target} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <a
      href={target}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        router.history.push(target);
      }}
    >
      {children}
    </a>
  );
}
