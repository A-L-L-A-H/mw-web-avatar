"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Toggle } from "@/components/ui/forms";
import { Section, SectionHead } from "@/components/ui/primitives";
import type { Locale } from "@/lib/i18n";
import { L } from "@/lib/site/copy";
import { ONBOARDING_STEPS } from "@/lib/site/content/onboarding";

const STEP_KEY = "avatar_onboarding_progress_v1";
const TASKS_KEY = "avatar_onboarding_tasks_v1";

type TaskChecks = Record<string, string[]>;

function readStep(): number {
  try {
    const raw = window.localStorage.getItem(STEP_KEY);
    if (raw === null) return 0;
    const index = Number(raw);
    return Number.isInteger(index) &&
      index >= 0 &&
      index < ONBOARDING_STEPS.length
      ? index
      : 0;
  } catch {
    return 0;
  }
}

function readTasks(): TaskChecks {
  try {
    const raw = window.localStorage.getItem(TASKS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      return {};
    const checks: TaskChecks = {};
    for (const [stepId, value] of Object.entries(parsed)) {
      if (Array.isArray(value)) {
        checks[stepId] = value.filter(
          (id): id is string => typeof id === "string",
        );
      }
    }
    return checks;
  } catch {
    return {};
  }
}

/** Guided four-step path; step position and checklist stay in this browser. */
export function OnboardingFlow({ locale }: { locale: Locale }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [tasks, setTasks] = useState<TaskChecks>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCurrentStep(readStep());
    setTasks(readTasks());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STEP_KEY, String(currentStep));
    } catch {
      // Private browsing: keep progress in memory only.
    }
  }, [currentStep, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch {
      // Private browsing: keep progress in memory only.
    }
  }, [tasks, hydrated]);

  const step = ONBOARDING_STEPS[currentStep]!;
  const checked = tasks[step.id] ?? [];
  const doneCount = step.tasks.filter((task) =>
    checked.includes(task.id),
  ).length;
  const stepComplete = step.tasks.length > 0 && doneCount === step.tasks.length;
  const isLast = currentStep === ONBOARDING_STEPS.length - 1;
  const completedSteps = ONBOARDING_STEPS.filter((item) => {
    const ids = tasks[item.id] ?? [];
    return (
      item.tasks.length > 0 && item.tasks.every((task) => ids.includes(task.id))
    );
  }).length;

  function toggleTask(taskId: string, next: boolean) {
    setTasks((previous) => {
      const current = previous[step.id] ?? [];
      const ids = next
        ? [...current.filter((id) => id !== taskId), taskId]
        : current.filter((id) => id !== taskId);
      return { ...previous, [step.id]: ids };
    });
  }

  return (
    <Section tone="surface" ariaLabelledBy="onboarding-flow-title">
      <SectionHead
        index="01"
        id="onboarding-flow-title"
        title={locale === "id" ? "Jalur empat langkah." : "The four-step path."}
        lead={
          locale === "id"
            ? "Centang yang sudah beres. Progres cuma disimpan di browser ini — nggak ada yang ngintip."
            : "Tick off what is already done. Progress stays in this browser only — nobody is peeking."
        }
        aside={`${completedSteps}/${ONBOARDING_STEPS.length} ${
          locale === "id" ? "LANGKAH BERES" : "STEPS DONE"
        }`}
      />

      <ol
        className="ent-steps"
        aria-label={locale === "id" ? "Langkah" : "Steps"}
      >
        {ONBOARDING_STEPS.map((item, index) => (
          <li
            key={item.id}
            className={
              index === currentStep
                ? "is-active"
                : (tasks[item.id]?.length ?? 0) > 0
                  ? "is-done"
                  : undefined
            }
            aria-current={index === currentStep ? "step" : undefined}
          >
            <span className="ent-step-num" aria-hidden="true">
              {item.index}
            </span>
            <span className="ent-step-label">
              <strong>{L(locale, item.title)}</strong>
              <span>
                {item.index} {locale === "id" ? "DARI" : "OF"}{" "}
                {ONBOARDING_STEPS.length}
              </span>
            </span>
          </li>
        ))}
      </ol>

      <div className="ent-bar" role="presentation">
        <span
          className="ent-bar-fill"
          style={{
            width: `${Math.round(((currentStep + 1) / ONBOARDING_STEPS.length) * 100)}%`,
          }}
        />
      </div>

      <div className="ent-panel" key={step.id}>
        <div className="ent-panel-head">
          <h2>{L(locale, step.title)}</h2>
          <span className="mono-label">
            STEP {step.index} · {doneCount}/{step.tasks.length}{" "}
            {locale === "id" ? "TUGAS" : "TASKS"}
          </span>
        </div>
        <div className="ent-panel-body">
          <p className="ent-head-lead">{L(locale, step.summary)}</p>

          <ul className="ent-rows">
            {step.tasks.map((task) => (
              <li className="ent-row" key={task.id}>
                <Toggle
                  label={L(locale, task.label)}
                  description={L(locale, task.detail)}
                  checked={checked.includes(task.id)}
                  onChange={(next) => toggleTask(task.id, next)}
                  name={task.id}
                />
              </li>
            ))}
          </ul>

          {stepComplete ? (
            <div className="ent-callout" role="status">
              <strong>{locale === "id" ? "BERES" : "CLEARED"}</strong>
              {locale === "id"
                ? "Langkah ini selesai. Lanjut kalau sudah siap, atau balik kapan saja."
                : "This step is done. Move on when ready, or come back whenever."}
            </div>
          ) : (
            <div className="ent-callout ent-callout--info">
              <strong>{locale === "id" ? "MASIH JALAN" : "IN PROGRESS"}</strong>
              {locale === "id"
                ? `${doneCount} dari ${step.tasks.length} tugas sudah dicentang.`
                : `${doneCount} of ${step.tasks.length} tasks checked off.`}
            </div>
          )}

          <div className="ent-inline-actions">
            {currentStep > 0 ? (
              <button
                type="button"
                className="text-link"
                onClick={() => setCurrentStep((index) => index - 1)}
              >
                {locale === "id" ? "Sebelumnya" : "Previous"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            ) : null}
            {isLast ? (
              <Link className="button button-dark" href={step.cta.href}>
                {L(locale, step.cta.label)}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                className="button button-dark"
                onClick={() => setCurrentStep((index) => index + 1)}
              >
                {locale === "id" ? "Lanjut" : "Next"}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          {!isLast ? (
            <p className="ent-mono-note">
              {L(locale, step.cta.label)}:{" "}
              <Link className="text-link" href={step.cta.href}>
                {step.cta.href}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </p>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
