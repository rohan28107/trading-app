"use client";

import { useState } from "react";

import { useAlertStore } from "@/stores/alert.store";

import CreateAlertForm from "./CreateAlertForm";
import AlertItem from "./AlertItem";

export default function AlertsPage() {
  const [showForm, setShowForm] = useState(false);

  const alerts = useAlertStore((state) => state.alerts);

  const activeAlerts = alerts.filter((alert) => alert.status === "ACTIVE");

  const triggeredAlerts = alerts.filter(
    (alert) => alert.status === "TRIGGERED",
  );

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Price alerts</h1>

            <p className="mt-1 text-sm text-gray-500">
              Monitor stocks and get notified when your target is reached.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((previous) => !previous)}
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {showForm ? "Close form" : "+ New alert"}
          </button>
        </div>

        {showForm && <CreateAlertForm onSuccess={() => setShowForm(false)} />}

        {/* Active alerts */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Active alerts
            </h2>

            <span className="text-sm text-gray-500">
              {activeAlerts.length} alerts
            </span>
          </div>

          {activeAlerts.length > 0 ? (
            activeAlerts.map((alert) => (
              <AlertItem key={alert.id} alert={alert} />
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <p className="font-medium text-gray-700">No active alerts</p>

              <p className="mt-1 text-sm text-gray-500">
                Create an alert to monitor your favorite stocks.
              </p>
            </div>
          )}
        </section>

        {/* Triggered alerts */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Triggered alerts
            </h2>

            <span className="text-sm text-gray-500">
              {triggeredAlerts.length} alerts
            </span>
          </div>

          {triggeredAlerts.length > 0 ? (
            triggeredAlerts.map((alert) => (
              <AlertItem key={alert.id} alert={alert} />
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <p className="font-medium text-gray-700">
                No triggered alerts yet
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Triggered alerts will appear here.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
