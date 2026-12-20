"use client";

import { useRef } from "react";

export function useCloseFocus() {
  const usedPointer = useRef(false);

  const trackProps = {
    onPointerDown: () => {
      usedPointer.current = true;
    },
    onKeyDown: () => {
      usedPointer.current = false;
    },
  };

  const contentProps = {
    onPointerDownOutside: () => {
      usedPointer.current = true;
    },
    onCloseAutoFocus: (event: Event) => {
      if (usedPointer.current) event.preventDefault();
      usedPointer.current = false;
    },
  };

  return { trackProps, contentProps };
}
