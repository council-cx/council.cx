import type { ChapterLink } from "../content/chapters";
import { Reveal } from "./Reveal";

const LINKS_LAG = 0.12;

const isExternal = (href: string) => href.startsWith("http");

function XIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path className="stroke" d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

const ICONS = { x: XIcon, mail: MailIcon, github: GitHubIcon };

export function LinkList({ links }: { links: ChapterLink[] }) {
  return (
    <Reveal as="ul" lag={LINKS_LAG} className="links">
      {links.map(({ label, href, ariaLabel, icon }) => {
        const Icon = icon && ICONS[icon];
        return (
          <li key={href}>
            <a href={href} aria-label={ariaLabel} {...(isExternal(href) && { target: "_blank", rel: "noopener noreferrer" })}>
              {Icon && <Icon />}
              {label}
            </a>
          </li>
        );
      })}
    </Reveal>
  );
}
