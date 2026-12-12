import type { ReactNode } from 'react';
import {
  ListActions,
  ListContent,
  ListIcon,
  ListItem,
  ListTitle,
} from './list';

export interface TeamMemberRowProps {
  name: string;
  secondaryText?: ReactNode;
  avatarSrc?: string;
  avatarAlt?: string;
  role?: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
  disabled?: boolean;
}

/** A noninteractive semantic list row; role, status, and actions belong to the consumer. */
export function TeamMemberRow({
  name,
  secondaryText,
  avatarSrc,
  avatarAlt = '',
  role,
  status,
  actions,
  disabled = false,
}: TeamMemberRowProps) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('');
  return (
    <ListItem disabled={disabled}>
      <ListIcon>
        {avatarSrc ? (
          <img src={avatarSrc} alt={avatarAlt} className="size-10 rounded-full object-cover" />
        ) : (
          <span aria-hidden="true" className="inline-flex size-10 items-center justify-center rounded-full border bg-muted text-sm font-semibold text-foreground">
            {initials || '?'}
          </span>
        )}
      </ListIcon>
      <ListContent className="space-y-2">
        <div className="flex min-w-0 flex-wrap items-start gap-x-4 gap-y-2">
          <div className="min-w-0 flex-1">
            <ListTitle>{name}</ListTitle>
            {secondaryText ? <p className="mt-1 break-words text-sm leading-relaxed text-muted-foreground">{secondaryText}</p> : null}
          </div>
          {status ? <div className="shrink-0">{status}</div> : null}
        </div>
        {role ? <div className="max-w-full">{role}</div> : null}
      </ListContent>
      {actions ? <ListActions>{actions}</ListActions> : null}
    </ListItem>
  );
}
