import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../lib/utils';

export interface SettingsSectionLink {
  id: string;
  label: string;
  href?: string;
}

export interface SettingsLayoutProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  sections: SettingsSectionLink[];
  children: ReactNode;
  actions?: ReactNode;
  activeSection?: string;
  onActiveSectionChange?: (sectionId: string) => void;
  /** Return true when custom navigation handled the link and its default should be prevented. */
  onNavigate?: (section: SettingsSectionLink) => boolean;
}

/** Responsive settings composition; navigation, content, and persistence remain consumer-owned. */
export function SettingsLayout({
  title,
  description,
  sections,
  children,
  actions,
  activeSection,
  onActiveSectionChange,
  onNavigate,
  className,
  ...props
}: SettingsLayoutProps) {
  const headingId = useId();
  const descriptionId = useId();

  return (
    <section
      aria-labelledby={headingId}
      aria-describedby={description ? descriptionId : undefined}
      className={cn('w-full min-w-0 space-y-6', className)}
      {...props}
    >
      <header className="space-y-2">
        <h2 id={headingId} className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
        {description ? <p id={descriptionId} className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
      </header>
      <div className="grid min-w-0 gap-6 md:grid-cols-4">
        <nav aria-label="Settings sections" className="min-w-0">
          <ul className="flex max-w-full gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible">
            {sections.map((section) => (
              <li key={section.id} className="shrink-0">
                <a
                  href={section.href ?? `#${section.id}`}
                  aria-current={activeSection === section.id ? 'location' : undefined}
                  onClick={(event) => {
                    onActiveSectionChange?.(section.id);
                    if (onNavigate?.(section)) event.preventDefault();
                  }}
                  className={cn(
                    'inline-flex min-h-10 items-center rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2',
                    activeSection === section.id && 'bg-muted text-foreground',
                  )}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 space-y-5 md:col-span-3">{children}</div>
      </div>
      {actions ? (
        <footer className="flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
          {actions}
        </footer>
      ) : null}
    </section>
  );
}
