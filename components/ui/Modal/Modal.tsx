"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/Button/Button";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon/Icon";
import { Title } from "@/components/ui/Title/Title";

export const ModalSize = { Small: "small", Medium: "medium" } as const;
export type ModalSize = (typeof ModalSize)[keyof typeof ModalSize];

export const ModalMobileLayout = { BottomPanel: "bottom-panel", Fullscreen: "fullscreen" } as const;
export type ModalMobileLayout = (typeof ModalMobileLayout)[keyof typeof ModalMobileLayout];

const sizes: Record<ModalSize, string> = {
  [ModalSize.Small]: "sm:w-100",
  [ModalSize.Medium]: "sm:w-140",
};

const titleSizes: Record<ModalSize, string> = {
  [ModalSize.Small]: "",
  [ModalSize.Medium]: "sm:text-xl",
};

const subtitleSizes: Record<ModalSize, string> = {
  [ModalSize.Small]: "",
  [ModalSize.Medium]: "sm:text-base",
};

const mobileLayouts: Record<ModalMobileLayout, string> = {
  [ModalMobileLayout.BottomPanel]:
    "max-sm:inset-x-0 max-sm:bottom-0 max-sm:max-h-9/10 max-sm:rounded-t-xl max-sm:motion-safe:animate-bottom-panel-in max-sm:motion-safe:data-[state=closed]:animate-bottom-panel-out",
  // dvh follows the browser's toolbars. The on-screen keyboard is handled by `interactiveWidget`
  // in app/layout.tsx, which iOS Safari doesn't support.
  // TODO: on iOS the keyboard can cover the footer buttons (Return still submits, "Done" shows
  // them again). Once the real forms exist, test them on an iPhone; if it gets in the way, add a
  // useVisualViewport hook that sizes and offsets the modal from window.visualViewport.
  [ModalMobileLayout.Fullscreen]:
    "max-sm:inset-x-0 max-sm:top-0 max-sm:h-dvh max-sm:motion-safe:animate-modal-in max-sm:motion-safe:data-[state=closed]:animate-modal-out",
};

const DEFAULT_CANCEL_LABEL = "Cancel";
const FOCUSABLE_SELECTOR =
  "input:enabled, select:enabled, textarea:enabled, button:enabled, a[href], [tabindex='0']";

export type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  size?: ModalSize;
  mobileLayout?: ModalMobileLayout;
  closeOnOutsideClick?: boolean;
  confirmLabel?: string;
  onConfirm?: () => void;
  confirmFormId?: string;
  confirmLoading?: boolean;
  cancelLabel?: string;
  children?: ReactNode;
};

export function Modal({
  open,
  onOpenChange,
  title,
  subtitle,
  size = ModalSize.Medium,
  mobileLayout = ModalMobileLayout.BottomPanel,
  closeOnOutsideClick = true,
  confirmLabel,
  onConfirm,
  confirmFormId,
  confirmLoading = false,
  cancelLabel = DEFAULT_CANCEL_LABEL,
  children,
}: ModalProps) {
  const openerRef = useRef<Element | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (open) openerRef.current = document.activeElement;
  }, [open]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-40 animate-overlay-in bg-neutral-900/20 data-[state=closed]:animate-overlay-out" />
        <DialogPrimitive.Content
          {...(!subtitle && { "aria-describedby": undefined })}
          onOpenAutoFocus={(event) => {
            if (bodyRef.current?.querySelector(FOCUSABLE_SELECTOR)) return;
            event.preventDefault();
            if (event.currentTarget instanceof HTMLElement) event.currentTarget.focus();
          }}
          onPointerDownOutside={(event) => {
            if (!closeOnOutsideClick) event.preventDefault();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (openerRef.current instanceof HTMLElement) openerRef.current.focus();
          }}
          className={cn(
            "fixed z-40 flex flex-col bg-white shadow-xl outline-none",
            "sm:inset-0 sm:m-auto sm:h-fit sm:max-h-9/10 sm:rounded-xl",
            "sm:motion-safe:animate-modal-in sm:motion-safe:data-[state=closed]:animate-modal-out",
            "motion-reduce:animate-overlay-in motion-reduce:data-[state=closed]:animate-overlay-out",
            sizes[size],
            mobileLayouts[mobileLayout],
          )}
        >
          <div
            className={cn(
              "shrink-0 max-sm:flex max-sm:min-h-14 max-sm:flex-col max-sm:justify-center max-sm:border-b max-sm:border-neutral-200 max-sm:px-4 max-sm:py-1 sm:px-6 sm:pt-6",
              !children && !confirmLabel && "sm:pb-6",
            )}
          >
            <DialogPrimitive.Title asChild>
              <Title level="modal" className={cn("pr-8", titleSizes[size])}>
                {title}
              </Title>
            </DialogPrimitive.Title>
            {subtitle && (
              <DialogPrimitive.Description
                className={cn("pr-8 text-sm font-medium text-neutral-700 sm:mt-1", subtitleSizes[size])}
              >
                {subtitle}
              </DialogPrimitive.Description>
            )}
          </div>

          {children && (
            <div
              ref={bodyRef}
              className="min-h-0 flex-auto overflow-y-auto max-sm:p-4 sm:px-6 sm:pt-4 sm:pb-6"
            >
              {children}
            </div>
          )}

          {confirmLabel && (
            <div
              className={cn(
                "flex shrink-0 justify-between gap-3 max-sm:border-t max-sm:border-neutral-200 max-sm:p-4 max-sm:*:flex-1 sm:pr-6 sm:pb-6 sm:pl-3",
                !children && "max-sm:border-t-0 sm:pt-6",
              )}
            >
              <Button variant="tertiary" onClick={() => onOpenChange(false)}>
                {cancelLabel}
              </Button>
              <Button
                type={confirmFormId ? "submit" : "button"}
                form={confirmFormId}
                loading={confirmLoading}
                onClick={() => onConfirm?.()}
              >
                {confirmLabel}
              </Button>
            </div>
          )}

          <DialogPrimitive.Close asChild>
            <Button
              variant="icon"
              aria-label="Close"
              className="absolute top-3 right-3 max-sm:top-2.5"
            >
              <Icon name="x" className="text-current" />
            </Button>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
