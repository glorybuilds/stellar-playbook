import React, { useEffect, useMemo, useRef, useState } from 'react'
import { LESSONS } from './lessons.js'
import {
  clearLessonRun,
  completedLessonCount,
  isLessonCompleted,
  loadLessonRun,
  loadProgress,
  markLessonCompleted,
  saveLessonRun,
} from './progress.js'
import { copyText } from '../utils/clipboard.js'
import { beginRun, settleRun } from './runnerState.js'
import './lesson.css'

// A value + copy button. Shows "Copied ✓" for ~1.6s only when the copy
// actually succeeded; otherwise "Copy failed" (the value stays selectable).
function CopyLine({ label, value, secret = false }) {
  const [copyState, setCopyState] = useState('idle')

  useEffect(() => {
    if (copyState === 'idle') return undefined
    const t = window.setTimeout(() => setCopyState('idle'), 1600)
    return () => window.clearTimeout(t)
  }, [copyState])

  const copy = async () => {
    const ok = await copyText(value)
    setCopyState(ok ? 'copied' : 'failed')
  }
  return (
    <div className="copyline">
      {label && <span className="pill copy-label">{label}</span>}
      <code className={secret ? 'lesson-secret' : ''}>{value}</code>
      <button type="button" className="btn btn-mini" onClick={copy}>
        {copyState === 'copied' ? 'Copied ✓' : copyState === 'failed' ? 'Copy failed' : 'Copy'}
      </button>
      <span className="sr-only" aria-live="polite">
        {copyState === 'copied' ? 'Copied to clipboard' : copyState === 'failed' ? 'Copy failed' : ''}
      </span>
    </div>
  )
}

function StepStatus({ status, error, onRetry }) {
  if (status === 'running') {
    return (
      <p className="lesson-status muted" role="status">
        ⏳ Running for real — local key generation or a live testnet call…
      </p>
    )
  }
  if (status === 'error') {
    return (
      <div className="lesson-error" role="alert">
        <p className="bad">✗ {error?.message ?? 'Something failed for real — shown here, never faked.'}</p>
        {error?.kind === 'rate-limit' && (
          <button className="btn" onClick={onRetry}>
            Retry funding
          </button>
        )}
      </div>
    )
  }
  return null
}

// Renders the plain-data result descriptor a step's run() returns.
function StepResult({ result }) {
  return (
    <div className="lesson-results">
      {result.ok && <p className="ok">✓ {result.ok}</p>}
      {(result.lines ?? []).map((line, i) => (
        <CopyLine key={`${line.label}-${i}`} label={line.label} value={line.value} secret={line.secret} />
      ))}
      {result.note && <p className="muted lesson-note">{result.note}</p>}
      {result.link && (
        <a href={result.link.href} target="_blank" rel="noreferrer" className="lesson-link">
          {result.link.label} ↗
        </a>
      )}
      {(result.extraLinks ?? []).map((link, i) => (
        <a
          key={`${link.href}-${i}`}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="lesson-link"
        >
          {link.label} ↗
        </a>
      ))}
    </div>
  )
}

function LessonRunner({ lesson, onCompleted }) {
  const { steps } = lesson
  // Restore finished steps + inputs for this lesson from sessionStorage so
  // switching tabs or lessons does not lose an in-progress run.
  const initialRun = useRef(null)
  if (!initialRun.current) initialRun.current = loadLessonRun(lesson.id)
  // per-step state: { status: idle|running|done|error, data, error }
  const [state, setState] = useState(initialRun.current.state)
  const [openCode, setOpenCode] = useState({})
  // editable per-step inputs, e.g. { 'step-3': { amount: '25', memo: '…' } }
  const [inputs, setInputs] = useState(initialRun.current.inputs)
  // Mirror of state that async run() functions can read for the latest results.
  const stateRef = useRef(state)
  useEffect(() => {
    saveLessonRun(lesson.id, state, inputs)
  }, [lesson.id, state, inputs])
  useEffect(() => {
    stateRef.current = state
  }, [state])
  // Monotonic run token: every run/reset bumps it, and an async step whose
  // token is no longer the latest has its result discarded. Without this, a
  // slow step 2 finishing after step 1 was re-run would resurrect stale data.
  const runTokenRef = useRef(0)

  const stepState = (id) => state[id] ?? { status: 'idle' }
  const doneCount = useMemo(
    () => steps.filter((s) => stepState(s.id).status === 'done').length,
    [state, steps],
  )
  const complete = steps.length > 0 && doneCount === steps.length

  useEffect(() => {
    if (!complete) return
    markLessonCompleted(lesson.id)
    if (onCompleted) onCompleted()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [complete, lesson.id])

  const canRun = (index) =>
    index === 0 || stepState(steps[index - 1].id).status === 'done'

  // Current values of a step's editable inputs (defaults filled in).
  const valuesFor = (step) => {
    const out = {}
    for (const inp of step.inputs ?? []) {
      out[inp.id] = inputs[step.id]?.[inp.id] ?? inp.defaultValue ?? ''
    }
    return out
  }

  const setInput = (stepId, inputId, value) =>
    setInputs((prev) => ({ ...prev, [stepId]: { ...(prev[stepId] ?? {}), [inputId]: value } }))

  const onRun = async (index) => {
    const step = steps[index]
    const token = ++runTokenRef.current
    // Re-running a step invalidates every step after it: a fresh keypair in
    // step 1, for example, means later results belong to the old account and
    // must be produced again. beginRun is pure so the rule is unit tested.
    setState((prev) => beginRun(steps, prev, index))
    try {
      const result = await step.run({
        // `prev` returns the raw `state` a previous step chose to hand on
        // (e.g. the keypairs from step 1); `view` is what the UI renders.
        prev: (id) => stateRef.current[id]?.data,
        inputs: valuesFor(step),
      })
      setState((prev) =>
        settleRun(prev, step.id, token, runTokenRef.current, {
          status: 'done',
          data: result?.state,
          view: result ?? {},
        }),
      )
    } catch (e) {
      // Real errors only — the UI never fakes success.
      setState((prev) =>
        settleRun(prev, step.id, token, runTokenRef.current, {
          status: 'error',
          error: e ?? new Error('Unknown error'),
        }),
      )
    }
  }

  const toggleCode = (id) => setOpenCode((prev) => ({ ...prev, [id]: !prev[id] }))

  const reset = () => {
    runTokenRef.current += 1 // discard any in-flight step result
    clearLessonRun(lesson.id)
    setState({})
    setOpenCode({})
    setInputs({})
  }

  return (
    <div className="lesson-runner">
      <div className="lesson-head">
        <h2 className="lesson-title">
          <span className="pill">Lesson {lesson.number}</span> {lesson.title}
        </h2>
        <p className="muted lesson-summary">{lesson.summary}</p>
      </div>

      <div className="lesson-warning" role="note">
        ⚠️ <strong>Secret keys shown are TESTNET-ONLY.</strong> Never paste a mainnet secret
        anywhere — not in a chat, not in a form, not here. Testnet XLM is free and worthless;
        mainnet keys move real money.
      </div>

      {complete && (
        <div className="lesson-complete" role="status">
          🎉 <strong>Lesson complete — every step ran for real: keys generated in your
          browser, transactions and network reads on Stellar testnet.</strong> Progress is saved in
          this browser.
        </div>
      )}

      <div className="lesson-progress card">
        <div className="lesson-progress-row">
          <span className="pill">
            Step {Math.min(doneCount + 1, steps.length)} of {steps.length}
          </span>
          <span className="muted">
            {doneCount}/{steps.length} steps done · finished steps are kept for this browser tab ·
            every step does real work — local key generation, a live testnet transaction or a
            network read
          </span>
          <button
            type="button"
            className="btn btn-mini lesson-reset"
            onClick={reset}
            disabled={Object.keys(state).length === 0}
          >
            Start over
          </button>
        </div>
        <div className="lesson-bar">
          <div
            className="lesson-bar-fill"
            style={{ width: `${(doneCount / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <ol className="lesson-steps">
        {steps.map((step, index) => {
          const st = stepState(step.id)
          const runnable = canRun(index)
          return (
            <li key={step.id} className={`card lesson-step ${st.status === 'done' ? 'is-done' : ''}`}>
              <div className="lesson-step-head">
                <span className={`lesson-step-num ${st.status === 'done' ? 'ok' : ''}`}>
                  {st.status === 'done' ? '✓' : index + 1}
                </span>
                <h3 className="lesson-step-title">{step.title}</h3>
                <button
                  type="button"
                  className="btn btn-mini"
                  onClick={() => toggleCode(step.id)}
                  aria-expanded={!!openCode[step.id]}
                >
                  {openCode[step.id] ? 'Hide the code' : 'Show me the code'}
                </button>
              </div>

              <p className="lesson-explain">{step.explain}</p>

              {openCode[step.id] && <pre>{step.code}</pre>}

              {step.inputs?.length > 0 && (
                <div className="lesson-inputs">
                  {step.inputs.map((inp) => (
                    <label key={inp.id} className="lesson-input-label">
                      {inp.label}
                      <input
                        className="lesson-input"
                        value={valuesFor(step)[inp.id]}
                        onChange={(e) => setInput(step.id, inp.id, e.target.value)}
                        placeholder={inp.placeholder}
                        inputMode={inp.inputMode}
                        maxLength={inp.maxLength}
                        autoComplete="off"
                        spellCheck="false"
                      />
                    </label>
                  ))}
                </div>
              )}

              <div className="lesson-run-row">
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!runnable || st.status === 'running'}
                  onClick={() => onRun(index)}
                >
                  {st.status === 'running'
                    ? 'Running…'
                    : st.status === 'done'
                      ? 'Run again'
                      : 'Run this step'}
                </button>
                {!runnable && (
                  <span className="muted lesson-locked">🔒 finish step {index} first</span>
                )}
              </div>

              <StepStatus status={st.status} error={st.error} onRetry={() => onRun(index)} />

              {st.status === 'done' && st.view && <StepResult result={st.view} />}
            </li>
          )
        })}
      </ol>

      <p className="muted lesson-foot">
        Lesson runs 100% in your browser against Stellar&apos;s public testnet — no API keys, no
        backend. Re-run it as many times as you like; a full run creates fresh accounts and new
        transactions you can verify on the explorer. Key generation happens locally in your
        browser; funding, payments, trustlines, Horizon reads and Soroban contract calls are live
        calls to Stellar testnet. Finished steps are kept for this browser tab only (sessionStorage),
        so switching tabs or lessons does not lose your run.
      </p>
    </div>
  )
}

export default function LessonPage() {
  const [activeId, setActiveId] = useState(LESSONS[0].id)
  const [progress, setProgress] = useState({})

  useEffect(() => {
    setProgress(loadProgress())
  }, [])

  const activeLesson = LESSONS.find((l) => l.id === activeId) ?? LESSONS[0]
  const doneLessons = completedLessonCount(progress)

  return (
    <section className="lesson">
      <div className="lesson-head">
        <h1 className="lesson-title">Learn Stellar by building</h1>
        <p className="muted lesson-summary">
          Real classes, not slideshows. Pick a lesson — keys are generated in your browser, and
          funding, payments, trustlines, Horizon reads and Soroban contract calls are live calls to
          Stellar&apos;s public testnet. Every step shows the core code it runs (trimmed of UI
          plumbing).
        </p>
      </div>

      <div className="lesson-picker" role="tablist" aria-label="Lessons">
        {LESSONS.map((l) => {
          const done = isLessonCompleted(progress, l.id)
          const active = l.id === activeLesson.id
          return (
            <button
              key={l.id}
              id={`lesson-tab-${l.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`lesson-panel-${l.id}`}
              tabIndex={active ? 0 : -1}
              className={`lesson-pick card${active ? ' active' : ''}`}
              onClick={() => setActiveId(l.id)}
              onKeyDown={(e) => {
                if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
                e.preventDefault()
                const at = LESSONS.findIndex((x) => x.id === l.id)
                const delta = e.key === 'ArrowRight' ? 1 : -1
                const next = LESSONS[(at + delta + LESSONS.length) % LESSONS.length]
                setActiveId(next.id)
                document.getElementById(`lesson-tab-${next.id}`)?.focus()
              }}
            >
              <span className="pill">Lesson {l.number}</span>
              <strong>{l.title}</strong>
              <span className={`lesson-pick-status${done ? ' done' : ''}`}>
                {done ? '✓ Completed' : `${l.steps.length} steps`}
              </span>
            </button>
          )
        })}
        <div className="lesson-picker-count muted">
          {doneLessons}/{LESSONS.length} lessons completed in this browser
        </div>
      </div>

      <div
        role="tabpanel"
        id={`lesson-panel-${activeLesson.id}`}
        aria-labelledby={`lesson-tab-${activeLesson.id}`}
      >
        <LessonRunner
          key={activeLesson.id}
          lesson={activeLesson}
          onCompleted={() => setProgress(loadProgress())}
        />
      </div>
    </section>
  )
}
