import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sun,
  User,
} from "lucide-react";
import { SITE } from "../data/portfolio";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Profiles";
  hint?: string;
  icon: typeof User;
  onSelect: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCopied?: (message: string) => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onCopied,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const focusTimerRef = useRef<number | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (focusTimerRef.current !== null) window.clearTimeout(focusTimerRef.current);
    };
  }, []);

  const commands = useMemo<CommandItem[]>(() => {
    const goTo = (id: string) => {
      onOpenChange(false);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const toggleTheme = () => {
      const isDark = document.documentElement.classList.contains("dark");
      const next = isDark ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.style.colorScheme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
      onOpenChange(false);
    };

    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(SITE.email);
      } catch {
        const textarea = document.createElement("textarea");
        textarea.value = SITE.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      onCopied?.(`Copied ${SITE.email}`);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        onOpenChange(false);
      }, 650);
    };

    const openExternal = (url: string) => {
      window.open(url, "_blank", "noopener,noreferrer");
      onOpenChange(false);
    };

    return [
      { id: "about", label: "About", group: "Navigate", hint: "01", icon: User, onSelect: () => goTo("about") },
      { id: "work", label: "Selected Work", group: "Navigate", hint: "03", icon: FolderGit2, onSelect: () => goTo("work") },
      { id: "stack", label: "Stack", group: "Navigate", hint: "04", icon: FolderGit2, onSelect: () => goTo("stack") },
      { id: "activity", label: "GitHub Activity", group: "Navigate", hint: "05", icon: FolderGit2, onSelect: () => goTo("activity") },
      { id: "achievements", label: "Achievements", group: "Navigate", hint: "07", icon: User, onSelect: () => goTo("achievements") },
      { id: "contact", label: "Contact", group: "Navigate", hint: "08", icon: Mail, onSelect: () => goTo("contact") },
      {
        id: "copy-email",
        label: copied ? "Email copied!" : `Copy email (${SITE.email})`,
        group: "Actions",
        icon: copied ? Check : Copy,
        onSelect: copyEmail,
      },
      {
        id: "resume",
        label: "Open Resume PDF",
        group: "Actions",
        icon: FileText,
        onSelect: () => openExternal(SITE.resumePdf),
      },
      {
        id: "theme",
        label: "Toggle light / dark theme",
        group: "Actions",
        icon: open && document.documentElement.classList.contains("dark") ? Sun : Moon,
        onSelect: toggleTheme,
      },
      { id: "github", label: "GitHub", group: "Profiles", icon: ArrowUpRight, onSelect: () => openExternal(SITE.socials.github) },
      { id: "linkedin", label: "LinkedIn", group: "Profiles", icon: ArrowUpRight, onSelect: () => openExternal(SITE.socials.linkedin) },
      { id: "twitter", label: "X / Twitter", group: "Profiles", icon: ArrowUpRight, onSelect: () => openExternal(SITE.socials.twitter) },
      { id: "leetcode", label: "LeetCode", group: "Profiles", icon: ArrowUpRight, onSelect: () => openExternal(SITE.socials.leetcode) },
    ];
  }, [open, copied, onOpenChange, onCopied]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(trimmed) ||
        cmd.group.toLowerCase().includes(trimmed),
    );
  }, [commands, query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      } else if (event.key === "Escape" && open) {
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      setQuery("");
      setActiveIndex(0);
      setCopied(false);
      focusTimerRef.current = window.setTimeout(() => inputRef.current?.focus(), 20);

      return () => {
        document.body.style.overflow = prevOverflow;
        if (focusTimerRef.current !== null) {
          window.clearTimeout(focusTimerRef.current);
          focusTimerRef.current = null;
        }
        if (copyTimerRef.current !== null) {
          window.clearTimeout(copyTimerRef.current);
          copyTimerRef.current = null;
        }
        previousFocusRef.current?.focus();
      };
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleListKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[activeIndex]?.onSelect();
    }
  };

  const groups = useMemo(() => {
    const order: CommandItem["group"][] = ["Navigate", "Actions", "Profiles"];
    return order
      .map((name) => ({
        name,
        items: filtered.filter((item) => item.group === name),
      }))
      .filter((group) => group.items.length > 0);
  }, [filtered]);

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => onOpenChange(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[16vh] backdrop-blur-[2px]"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.97, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: EASE }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[460px] overflow-hidden rounded-xl border border-line-strong bg-bg shadow-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-line px-3.5 py-2.5">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleListKeyDown}
                placeholder="Type a command or section..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                ESC
              </kbd>
            </div>

            <div className="max-h-[300px] overflow-y-auto p-1.5">
              {groups.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-ink-muted">
                  No matching commands.
                </p>
              ) : (
                groups.map((group) => (
                  <div key={group.name} className="mb-1.5 last:mb-0">
                    <p className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      {group.name}
                    </p>
                    {group.items.map((item) => {
                      flatIndex += 1;
                      const currentIndex = flatIndex;
                      const isSelected = currentIndex === activeIndex;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(currentIndex)}
                          onClick={item.onSelect}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-left text-sm transition-colors ${
                            isSelected
                              ? "bg-surface text-ink"
                              : "text-ink-secondary hover:bg-surface/60"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                            {item.label}
                          </span>
                          {item.hint && (
                            <span className="font-mono text-[11px] text-ink-muted">
                              {item.hint}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
