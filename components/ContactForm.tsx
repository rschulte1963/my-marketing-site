"use client";

import { useActionState, useId, useState } from "react";
import { sendInquiry, type ContactField, type ContactState } from "@/app/connect/actions";

export type ContactTopic = {
  /** Tab label; also sent as the inquiry type. */
  label: string;
  messageLabel: string;
  placeholder: string;
  submit: string;
};

type ContactFormProps = {
  topics: ContactTopic[];
  /** Shown after a successful send. */
  sentMessage: string;
  /** Shown when sending fails (not for validation errors). */
  failedMessage: string;
  /** Shown above the fields when some of them need fixing. */
  invalidMessage: string;
};

const INPUT =
  "w-full rounded-[10px] border border-line bg-ink px-3.5 py-3 text-base text-text placeholder:text-faint focus:border-bright focus:shadow-[0_0_0_3px_rgb(26_141_232/0.18)] focus:outline-none aria-invalid:border-danger";

const INITIAL: ContactState = { status: "idle" };

/** Tabbed inquiry form on the Connect page. Posts to the sendInquiry server action. */
export default function ContactForm({ topics, sentMessage, failedMessage, invalidMessage }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(sendInquiry, INITIAL);
  const [topicIndex, setTopicIndex] = useState(0);
  // Bumped on every result so the fields remount with the values returned by the server.
  const [attempt, setAttempt] = useState(0);
  const [lastState, setLastState] = useState(state);
  if (state !== lastState) {
    setLastState(state);
    setAttempt((n) => n + 1);
  }

  const id = useId();
  const topic = topics[topicIndex];
  const errors = state.status === "error" ? state.fieldErrors : {};
  const values = state.status === "error" ? state.values : {};

  const fieldProps = (name: ContactField) => ({
    id: `${id}-${name}`,
    name,
    defaultValue: values[name] ?? "",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    className: INPUT,
  });

  const fieldError = (name: ContactField) =>
    errors[name] ? (
      <span id={`${id}-${name}-error`} className="text-[13.5px] text-danger">
        {errors[name]}
      </span>
    ) : null;

  return (
    <section className="mx-auto max-w-[1180px] px-7 pb-10">
      <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6 md:p-8">
        <fieldset className="mb-[26px] flex min-w-0 gap-0 overflow-x-auto overflow-y-hidden shadow-[inset_0_-1px_0_var(--color-line)] sm:gap-1.5">
          <legend className="sr-only">What is this about?</legend>
          {topics.map((t, i) => (
            <label
              key={t.label}
              className="shrink-0 cursor-pointer border-b-2 border-transparent px-2 py-2.5 text-[13px] font-semibold whitespace-nowrap sm:px-4 sm:text-[14px] text-muted has-checked:border-bright has-checked:text-deep has-focus-visible:outline-2 has-focus-visible:outline-bright"
            >
              <input
                type="radio"
                name={`${id}-topic`}
                className="sr-only"
                checked={i === topicIndex}
                onChange={() => setTopicIndex(i)}
              />
              {t.label}
            </label>
          ))}
        </fieldset>

        {state.status === "sent" ? (
          <div role="status" className="rounded-[10px] bg-cyan/20 px-4 py-3.5 text-[15px] font-medium text-deep">
            {sentMessage}
          </div>
        ) : null}

        <form key={attempt} action={formAction} className={state.status === "sent" ? "mt-6" : ""}>
          <input type="hidden" name="topic" value={topic.label} />
          {/* Honeypot for bots. Hidden from people and assistive tech. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          {state.status === "error" ? (
            <p role="alert" className="mb-5 rounded-[10px] bg-danger/8 px-4 py-3.5 text-[15px] text-danger">
              {state.reason === "invalid" ? invalidMessage : failedMessage}
            </p>
          ) : null}

          <div className="grid gap-[18px] md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor={`${id}-name`} className="text-[14px] font-semibold">
                Name
              </label>
              <input {...fieldProps("name")} type="text" autoComplete="name" required placeholder="Jane Doe" />
              {fieldError("name")}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor={`${id}-email`} className="text-[14px] font-semibold">
                Email
              </label>
              <input
                {...fieldProps("email")}
                type="email"
                autoComplete="email"
                required
                placeholder="jane@company.com"
              />
              {fieldError("email")}
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor={`${id}-company`} className="text-[14px] font-semibold">
                Company / Organization
              </label>
              <input {...fieldProps("company")} type="text" autoComplete="organization" placeholder="Optional" />
              {fieldError("company")}
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor={`${id}-message`} className="text-[14px] font-semibold">
                {topic.messageLabel}
              </label>
              <textarea
                {...fieldProps("message")}
                rows={5}
                required
                maxLength={5000}
                placeholder={topic.placeholder}
                className={`${INPUT} resize-y`}
              />
              {fieldError("message")}
            </div>
          </div>

          <button
            type="submit"
            disabled={pending}
            className="bg-brand-gradient mt-[22px] cursor-pointer rounded-[10px] px-[26px] py-[13px] text-[15px] font-semibold text-white hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
          >
            {pending ? "Sending…" : topic.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
