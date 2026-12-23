"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useAlertStore } from "@/stores/alert.store";
import type { PriceAlert } from "@/types/alert.types";

import AlertToast from "./AlertToast";

export default function AlertToastContainer() {
  const alerts = useAlertStore((state) => state.alerts);

  const [notifications, setNotifications] = useState<PriceAlert[]>([]);

  // Keep track of alerts that were already triggered.
  const previousTriggeredIds = useRef<Set<string> | null>(null);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((previous) => previous.filter((alert) => alert.id !== id));
  }, []);

  useEffect(() => {
    const triggeredIds = new Set(
      alerts
        .filter((alert) => alert.status === "TRIGGERED")
        .map((alert) => alert.id),
    );

    // Initialize with persisted alerts.
    // This prevents old notifications appearing after refresh.
    if (previousTriggeredIds.current === null) {
      previousTriggeredIds.current = triggeredIds;
      return;
    }

    const newlyTriggered = alerts.filter(
      (alert) =>
        alert.status === "TRIGGERED" &&
        !previousTriggeredIds.current!.has(alert.id),
    );

    if (newlyTriggered.length > 0) {
      setNotifications((previous) => [...previous, ...newlyTriggered]);
    }

    previousTriggeredIds.current = triggeredIds;
  }, [alerts]);

  return (
    <div className="pointer-events-none fixed right-4 top-20 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {notifications.map((alert) => (
        <div key={alert.id} className="pointer-events-auto">
          <AlertToast alert={alert} onDismiss={dismissNotification} />
        </div>
      ))}
    </div>
  );
}
