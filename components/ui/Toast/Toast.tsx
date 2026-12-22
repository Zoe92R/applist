"use client";

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/Button/Button";
import { cn } from "@/components/ui/cn";
import { Icon, type IconName } from "@/components/ui/Icon/Icon";

export const TOAST_DURATION_MS = 4000;
export const TOAST_EXIT_MS = 150;
export const MAX_TOASTS = 3;

export const ToastVariant = { Success: "success", Error: "error" } as const;
export type ToastVariant = (typeof ToastVariant)[keyof typeof ToastVariant];

const variantIcons: Record<ToastVariant, { name: IconName; className?: string }> = {
  [ToastVariant.Success]: { name: "circle-check" },
  [ToastVariant.Error]: { name: "circle-alert", className: "text-danger-700" },
};

export type ToastProps = {
  message: string;
  variant?: ToastVariant;
  leaving?: boolean;
  onClose?: () => void;
};

export function Toast({
  message,
  variant = ToastVariant.Success,
  leaving = false,
  onClose,
}: ToastProps) {
  return (
    <div
      role={variant === ToastVariant.Error ? "alert" : undefined}
      className={cn(
        "flex w-72 items-start gap-3 rounded-lg bg-white px-4 py-3 text-sm shadow-lg ring-1 ring-neutral-900/5",
        "transition duration-200 ease-out starting:-translate-y-2 starting:opacity-0 motion-reduce:starting:translate-y-0",
        leaving && "opacity-0 duration-150 ease-in",
        onClose && "pointer-events-auto pr-3",
      )}
    >
      <Icon {...variantIcons[variant]} />
      <p className="min-w-0 flex-1 font-medium text-neutral-900">{message}</p>
      {onClose && (
        <Button variant="icon" className="size-6 rounded-md" aria-label="Dismiss" onClick={onClose}>
          <Icon name="x" size="sm" className="text-current" />
        </Button>
      )}
    </div>
  );
}

type ToastEntry = {
  id: number;
  message: string;
  variant: ToastVariant;
  leaving: boolean;
};

type ToastContextValue = {
  showToast: (message: string) => void;
  showErrorToast: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = use(ToastContext);
  if (!context) throw new Error("useToast must be used inside <ToastProvider>.");
  return context;
}

export function ToastProvider({
  children,
  duration = TOAST_DURATION_MS,
}: {
  children: ReactNode;
  duration?: number;
}) {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const nextId = useRef(0);
  const exitTimers = useRef(new Set<number>());

  useEffect(() => {
    const timers = exitTimers.current;
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const dismiss = useCallback((id: number) => {
    setToasts((current) =>
      current.map((toast) => (toast.id === id ? { ...toast, leaving: true } : toast)),
    );
    const timer = window.setTimeout(() => {
      exitTimers.current.delete(timer);
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, TOAST_EXIT_MS);
    exitTimers.current.add(timer);
  }, []);

  const addToast = useCallback((message: string, variant: ToastVariant) => {
    nextId.current += 1;
    const id = nextId.current;
    setToasts((current) => {
      const next = [...current, { id, message, variant, leaving: false }];
      const dropped = new Set(
        next
          .filter((toast) => !toast.leaving)
          .slice(0, -MAX_TOASTS)
          .map((toast) => toast.id),
      );
      return next.filter((toast) => !dropped.has(toast.id));
    });
  }, []);

  const value = useMemo<ToastContextValue>(
    () => ({
      showToast: (message) => addToast(message, ToastVariant.Success),
      showErrorToast: (message) => addToast(message, ToastVariant.Error),
    }),
    [addToast],
  );

  const toastsOf = (variant: ToastVariant) =>
    toasts.filter((toast) => toast.variant === variant);

  return (
    <ToastContext value={value}>
      {children}
      <div
        aria-live="off"
        onPointerDown={(event) => event.stopPropagation()}
        className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-2"
      >
        {toastsOf(ToastVariant.Error).map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            variant={toast.variant}
            leaving={toast.leaving}
            onClose={() => dismiss(toast.id)}
          />
        ))}
        <div role="status" className="flex flex-col items-center gap-2">
          {toastsOf(ToastVariant.Success).map((toast) => (
            <TimedToast key={toast.id} toast={toast} duration={duration} onDismiss={dismiss} />
          ))}
        </div>
      </div>
    </ToastContext>
  );
}

function TimedToast({
  toast,
  duration,
  onDismiss,
}: {
  toast: ToastEntry;
  duration: number;
  onDismiss: (id: number) => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(toast.id), duration);
    return () => window.clearTimeout(timer);
  }, [toast.id, duration, onDismiss]);

  return <Toast message={toast.message} variant={toast.variant} leaving={toast.leaving} />;
}
