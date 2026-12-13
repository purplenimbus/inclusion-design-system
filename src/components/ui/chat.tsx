import { ArrowDown, ArrowUp, Check, CheckCheck, CircleAlert, Clock, FileText, LoaderCircle, Paperclip } from 'lucide-react';
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/utils';

/* ------------------------------------------------------------------ bubble */

export type ChatSide = 'mine' | 'assistant' | 'other';
export type ChatStatus = 'sending' | 'sent' | 'read' | 'failed';

export interface ChatAttachment {
  url: string;
  kind: 'image' | 'file';
  name?: string;
}

export interface ChatBubbleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** mine: right, filled. assistant: left, muted. other: left, outlined, with a name. */
  side: ChatSide;
  children?: ReactNode;
  /** Name shown above an `other` bubble (group chats). */
  sender?: ReactNode;
  /** Small text under the bubble: a time, "via Telegram". */
  meta?: ReactNode;
  status?: ChatStatus;
  attachment?: ChatAttachment | null;
  /** A map, document, list, card or chart (see `RichMessage`), shown above the text. */
  rich?: ReactNode;
  /** Shown under a failed bubble. */
  onRetry?: () => void;
}

const bubbleSides: Record<ChatSide, string> = {
  mine: 'rounded-br-md bg-primary text-primary-foreground',
  assistant: 'rounded-bl-md bg-muted text-foreground',
  other: 'rounded-bl-md border border-border bg-background text-foreground',
};

const statusIcon: Record<ChatStatus, { icon: typeof Check; label: string }> = {
  sending: { icon: Clock, label: 'Sending' },
  sent: { icon: Check, label: 'Sent' },
  read: { icon: CheckCheck, label: 'Read' },
  failed: { icon: CircleAlert, label: 'Not sent' },
};

/** One message. Text keeps its line breaks; long words wrap instead of overflowing. */
export const ChatBubble = forwardRef<HTMLDivElement, ChatBubbleProps>(function ChatBubble(
  { side, children, sender, meta, status, attachment, rich, onRetry, className, ...props },
  ref,
) {
  const mine = side === 'mine';
  const Status = status ? statusIcon[status] : null;

  return (
    <div ref={ref} className={cn('flex flex-col', mine ? 'items-end' : 'items-start', className)} {...props}>
      <div
        className={cn(
          'max-w-[85%] overflow-hidden rounded-2xl text-sm [overflow-wrap:anywhere]',
          rich ? 'w-80' : null,
          attachment?.kind === 'image' && 'w-72',
          bubbleSides[side],
          status === 'sending' && !attachment && 'opacity-70',
          status === 'failed' && 'ring-2 ring-destructive/60',
        )}
      >
        {sender && side === 'other' && <span className="block px-4 pt-2.5 text-xs font-medium text-muted-foreground">{sender}</span>}
        {attachment?.kind === 'image' && <BubbleImage key={attachment.url} attachment={attachment} uploading={status === 'sending'} />}
        {attachment?.kind === 'file' && (
          <a
            href={status === 'sending' ? undefined : attachment.url}
            target="_blank"
            rel="noreferrer"
            aria-busy={status === 'sending' || undefined}
            className={cn('mx-2 mt-2 flex items-center gap-2 rounded-xl px-3 py-2 underline-offset-2', status !== 'sending' && 'hover:underline', mine ? 'bg-primary-foreground/15' : 'bg-background/70')}
          >
            {status === 'sending' ? (
              <LoaderCircle className="size-4 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            ) : (
              <FileText className="size-4 shrink-0" aria-hidden="true" />
            )}
            <span className="truncate">{attachment.name ?? 'File'}</span>
            {status === 'sending' && <span className="shrink-0 text-xs opacity-80">Uploading…</span>}
          </a>
        )}
        {rich && <div className="p-1.5 pb-0 last:pb-1.5">{rich}</div>}
        {children != null && children !== '' && <div className="whitespace-pre-wrap px-4 py-2.5">{children}</div>}
      </div>
      {(meta || Status) && (
        <div className="mt-1 flex items-center gap-1 px-1 text-[11px] text-muted-foreground">
          {meta}
          {Status && mine && (
            <Status.icon className={cn('size-3.5', status === 'failed' && 'text-destructive')} aria-label={Status.label} role="img" />
          )}
        </div>
      )}
      {status === 'failed' && onRetry && (
        <button type="button" onClick={onRetry} className="mt-1 px-1 text-xs font-medium text-destructive underline-offset-2 hover:underline">
          Not sent. Tap to retry
        </button>
      )}
    </div>
  );
});

/**
 * A photo in a bubble: keeps its space with a soft placeholder until it has loaded (no
 * jump or blank flash), and shows a spinner over it while it is still uploading.
 */
function BubbleImage({ attachment, uploading }: { attachment: ChatAttachment; uploading: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <a href={uploading ? undefined : attachment.url} target="_blank" rel="noreferrer" aria-busy={uploading || !loaded || undefined} className="relative block min-h-40 bg-muted">
      {!loaded && !failed && <span aria-hidden="true" className="absolute inset-0 animate-pulse bg-muted motion-reduce:animate-none" />}
      {failed ? (
        <span className="flex h-40 items-center justify-center gap-2 text-xs text-muted-foreground">
          <CircleAlert className="size-4" aria-hidden="true" />
          Photo not available
        </span>
      ) : (
        <img
          src={attachment.url}
          alt={attachment.name ?? 'Photo'}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn('max-h-72 w-full object-cover transition-opacity duration-150 motion-reduce:transition-none', loaded ? 'opacity-100' : 'opacity-0')}
        />
      )}
      {uploading && (
        <span className="absolute inset-0 flex items-center justify-center bg-foreground/30">
          <span className="flex items-center gap-2 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground">
            <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            Uploading…
          </span>
        </span>
      )}
    </a>
  );
}

/* ------------------------------------------------------------ quick replies */

export interface QuickReply {
  value: string;
  label: string;
}

export interface QuickRepliesProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  options: QuickReply[];
  onSelect: (option: QuickReply) => void;
  disabled?: boolean;
  align?: 'start' | 'end';
}

/** Tappable answers under a message (Approve / Reject). */
export function QuickReplies({ options, onSelect, disabled, align = 'start', className, ...props }: QuickRepliesProps) {
  if (!options.length) return null;

  return (
    <div role="group" aria-label="Quick replies" className={cn('flex flex-wrap gap-2', align === 'end' && 'justify-end', className)} {...props}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(o)}
          className="min-h-9 rounded-full border border-primary/40 bg-background px-4 text-sm font-medium text-foreground transition hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------- typing */

/** Three dots in an assistant bubble while a reply is on its way. */
export function TypingIndicator({ label = 'Typing', className }: { label?: string; className?: string }) {
  return (
    <div className={cn('flex', className)} role="status" aria-label={label}>
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-muted px-4 py-3.5">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            className="size-1.5 animate-bounce rounded-full bg-muted-foreground/70 motion-reduce:animate-none"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- divider */

export function ChatDivider({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-center gap-3 py-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground', className)} role="separator">
      <span className="h-px flex-1 bg-border" />
      {children}
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

/* ---------------------------------------------------------------- thread */

export interface ChatThreadHandle {
  /** Scroll to the newest message. */
  scrollToBottom: (smooth?: boolean) => void;
}

export interface ChatThreadProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Changes whenever a message is added at the bottom (e.g. the last id), to follow new messages. */
  latestKey?: string | number | null;
  /** Called when scrolled near the top, to load older messages. */
  onReachTop?: () => void;
  /** Shown at the top while older messages load. */
  loadingOlder?: boolean;
  emptyState?: ReactNode;
}

/**
 * The scrolling message list. Sticks to the bottom while you're there; if you've scrolled up
 * to read, new messages don't yank you down: a "new messages" pill appears instead. Loading
 * older messages above keeps your place.
 */
export const ChatThread = forwardRef<ChatThreadHandle, ChatThreadProps>(function ChatThread(
  { children, latestKey, onReachTop, loadingOlder, emptyState, className, ...props },
  ref,
) {
  const box = useRef<HTMLDivElement>(null);
  const atBottom = useRef(true);
  const lastKey = useRef(latestKey);
  const prevHeight = useRef(0);
  const [unseen, setUnseen] = useState(false);

  const scrollToBottom = useCallback((smooth = false) => {
    const el = box.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
    setUnseen(false);
  }, []);

  useImperativeHandle(ref, () => ({ scrollToBottom }), [scrollToBottom]);

  // New message at the bottom: follow it if we were at the bottom, else show the pill.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    if (latestKey !== lastKey.current) {
      lastKey.current = latestKey;
      if (atBottom.current) el.scrollTop = el.scrollHeight;
      else setUnseen(true);
    } else if (prevHeight.current && el.scrollHeight > prevHeight.current && !atBottom.current) {
      // Older messages were added above: keep what you were reading in place.
      el.scrollTop += el.scrollHeight - prevHeight.current;
    } else if (atBottom.current) {
      el.scrollTop = el.scrollHeight; // typing dots, images loading
    }
    prevHeight.current = el.scrollHeight;
  });

  useEffect(() => {
    scrollToBottom();
    // Keep the newest message in view when the box changes size (keyboard opening, rotation).
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const watch = new ResizeObserver(() => {
      if (atBottom.current) el.scrollTop = el.scrollHeight;
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, [scrollToBottom]);

  function onScroll() {
    const el = box.current;
    if (!el) return;
    atBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
    if (atBottom.current) setUnseen(false);
    if (el.scrollTop < 80 && onReachTop && !loadingOlder) onReachTop();
    prevHeight.current = el.scrollHeight;
  }

  const empty = !children || (Array.isArray(children) && children.length === 0);

  return (
    <div className={cn('relative min-h-0 flex-1', className)} {...props}>
      <div ref={box} onScroll={onScroll} role="log" aria-live="polite" aria-relevant="additions" className="h-full overflow-y-auto overscroll-contain px-4 py-4">
        {loadingOlder && <p className="pb-2 text-center text-xs text-muted-foreground">Loading earlier messages…</p>}
        {empty && emptyState ? <div className="grid h-full place-items-center">{emptyState}</div> : <div className="flex flex-col gap-3">{children}</div>}
      </div>
      {unseen && (
        <button
          type="button"
          onClick={() => scrollToBottom(true)}
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background shadow-lg"
        >
          <ArrowDown className="size-3.5" aria-hidden="true" /> New messages
        </button>
      )}
    </div>
  );
});

/* -------------------------------------------------------------- composer */

export interface ChatComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  /** Shows the paperclip; called with the picked file. */
  onAttach?: (file: File) => void;
  accept?: string;
  placeholder?: string;
  disabled?: boolean;
  /** Disables sending while still letting people type. */
  sending?: boolean;
  /** Something attached and waiting (a photo chip), shown above the box. */
  pending?: ReactNode;
  label?: string;
  maxRows?: number;
  className?: string;
}

/**
 * Message box that grows with what you type. Enter sends, Shift+Enter adds a line; on
 * touch keyboards Enter adds a line and the button sends.
 */
export const ChatComposer = forwardRef<HTMLTextAreaElement, ChatComposerProps>(function ChatComposer(
  { value, onChange, onSend, onAttach, accept = 'image/*', placeholder = 'Message', disabled, sending, pending, label = 'Message', maxRows = 6, className },
  ref,
) {
  const area = useRef<HTMLTextAreaElement>(null);
  const file = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => area.current as HTMLTextAreaElement);

  useLayoutEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = 'auto';
    const line = parseFloat(getComputedStyle(el).lineHeight) || 20;
    el.style.height = `${Math.min(el.scrollHeight, line * maxRows + 20)}px`;
  }, [value, maxRows]);

  const canSend = !disabled && !sending && (value.trim() !== '' || Boolean(pending));

  function submit(e?: FormEvent) {
    e?.preventDefault();
    if (canSend) onSend();
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    const touch = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
    if (e.key === 'Enter' && !e.shiftKey && !touch && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <form onSubmit={submit} className={cn('space-y-2', className)}>
      {pending}
      <div className="flex items-end gap-2 rounded-3xl border border-border bg-card p-1.5 focus-within:ring-2 focus-within:ring-ring">
        {onAttach && (
          <>
            <input
              ref={file}
              type="file"
              accept={accept}
              className="hidden"
              onChange={(e) => {
                const picked = e.currentTarget.files?.[0];
                if (picked) onAttach(picked);
                e.currentTarget.value = '';
              }}
            />
            <button
              type="button"
              aria-label={accept === 'image/*' ? 'Attach a photo' : 'Attach a file'}
              disabled={disabled}
              onClick={() => file.current?.click()}
              className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-50"
            >
              <Paperclip className="size-5" aria-hidden="true" />
            </button>
          </>
        )}
        <textarea
          ref={area}
          rows={1}
          aria-label={label}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => onChange(e.currentTarget.value)}
          onKeyDown={onKeyDown}
          enterKeyHint="send"
          className={cn('max-h-48 min-h-9 flex-1 resize-none bg-transparent py-2 text-base leading-5 outline-none placeholder:text-muted-foreground sm:text-sm', !onAttach && 'pl-3')}
        />
        <button
          type="submit"
          aria-label="Send"
          disabled={!canSend}
          className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground"
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
});
