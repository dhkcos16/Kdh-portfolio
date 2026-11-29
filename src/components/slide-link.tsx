import type { ReactNode } from "react";

type SlideLinkProps = {
  href: string;
  children: ReactNode;
  translate?: "no";
};

export function SlideLink({ href, children, translate }: SlideLinkProps) {
  return (
    <a href={href} className="tap slide-link" translate={translate}>
      <span className="slide-link-mask">
        <span className="slide-link-line">{children}</span>
        <span className="slide-link-line" aria-hidden="true">
          {children}
        </span>
      </span>
    </a>
  );
}
