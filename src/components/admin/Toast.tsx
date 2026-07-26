"use client";

import { useEffect, useState } from "react";

type ToastItem = { id: number; message: string };

let listeners: Array<(t: ToastItem) => void> = [];
let counter = 0;

/** Fire a transient toast from anywhere on the client (admin action feedback).
 *  A <Toaster /> mounted once (in the admin layout) renders them. */
export function toast(message: string) {
  const item = { id: ++counter, message };
  listeners.forEach((l) => l(item));
}

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    const listener = (item: ToastItem) => {
      setItems((prev) => [...prev, item]);
      setTimeout(() => setItems((prev) => prev.filter((i) => i.id !== item.id)), 4000);
    };
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2"
      role="status"
      aria-live="polite"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-3 border-2 border-danger bg-elevated px-4 py-3 max-w-xs"
        >
          <span className="w-2 h-2 bg-danger shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs text-danger">{item.message}</span>
        </div>
      ))}
    </div>
  );
}
