"use client";

import { useEffect, useRef, useState } from "react";
import { TURNSTILE_SITEKEY } from "@/lib/turnstile-actions";

type TurnstileWidgetId = string;

type TurnstileRenderOptions = {
  sitekey: string;
  action: string;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "compact" | "flexible";
  callback: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: () => void;
  "timeout-callback"?: () => void;
};

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: TurnstileRenderOptions,
  ) => TurnstileWidgetId;
  reset: (widgetId?: TurnstileWidgetId) => void;
  remove: (widgetId: TurnstileWidgetId) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

interface TurnstileWidgetProps {
  action: string;
  onToken: (token: string) => void;
  resetKey?: number;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "compact" | "flexible";
  className?: string;
}

export default function TurnstileWidget({
  action,
  onToken,
  resetKey = 0,
  theme = "light",
  size = "normal",
  className = "",
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<TurnstileWidgetId | null>(null);
  const onTokenRef = useRef(onToken);
  const [loadFailed, setLoadFailed] = useState(false);

  onTokenRef.current = onToken;

  useEffect(() => {
    let cancelled = false;
    let pollTimer: number | null = null;
    let attempts = 0;

    const mountWidget = () => {
      if (cancelled || !containerRef.current || widgetIdRef.current !== null) {
        return;
      }
      if (!window.turnstile?.render) {
        return;
      }

      setLoadFailed(false);
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: TURNSTILE_SITEKEY,
        action,
        theme,
        size,
        callback: (token: string) => {
          onTokenRef.current(token);
        },
        "expired-callback": () => {
          onTokenRef.current("");
          if (widgetIdRef.current !== null) {
            window.turnstile?.reset(widgetIdRef.current);
          }
        },
        "timeout-callback": () => {
          onTokenRef.current("");
          if (widgetIdRef.current !== null) {
            window.turnstile?.reset(widgetIdRef.current);
          }
        },
        "error-callback": () => {
          onTokenRef.current("");
        },
      });
    };

    if (window.turnstile?.render) {
      mountWidget();
    } else {
      pollTimer = window.setInterval(() => {
        attempts += 1;
        if (window.turnstile?.render) {
          if (pollTimer !== null) window.clearInterval(pollTimer);
          mountWidget();
        } else if (attempts >= 60) {
          if (pollTimer !== null) window.clearInterval(pollTimer);
          if (!cancelled) setLoadFailed(true);
        }
      }, 200);
    }

    return () => {
      cancelled = true;
      if (pollTimer !== null) window.clearInterval(pollTimer);
      if (widgetIdRef.current !== null) {
        try {
          window.turnstile?.remove(widgetIdRef.current);
        } catch {
          // Ignore teardown errors if DOM node was already removed.
        }
        widgetIdRef.current = null;
      }
    };
  }, [action, theme, size]);

  useEffect(() => {
    if (resetKey === 0) return;
    onTokenRef.current("");
    if (widgetIdRef.current !== null) {
      try {
        window.turnstile?.reset(widgetIdRef.current);
      } catch {
        // Ignore reset errors if widget is mid-remount.
      }
    }
  }, [resetKey]);

  return (
    <div className={className}>
      <div ref={containerRef} />
      {loadFailed && (
        <p
          role="alert"
          style={{
            marginTop: 6,
            fontSize: 12,
            color: theme === "dark" ? "#fecaca" : "#b91c1c",
          }}
        >
          Security check could not load. Please disable any script blocker and
          refresh.
        </p>
      )}
    </div>
  );
}
