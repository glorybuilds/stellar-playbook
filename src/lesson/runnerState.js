// Pure state transitions for the lesson runner. Kept out of the React
// component so the step-invalidation rule and the stale-result guard can be
// unit tested directly.

// Start running step at `index` and invalidate every step after it: results
// from a previous run (old keypairs, old hashes, old memos) must never be
// paired with a fresh run.
export function beginRun(steps, state, index) {
  const next = {
    ...state,
    [steps[index].id]: { ...(state[steps[index].id] ?? {}), status: 'running', error: undefined },
  }
  for (const later of steps.slice(index + 1)) delete next[later.id]
  return next
}

// Apply an async step's outcome only if no newer run has started since it was
// launched (`token === latestToken`). Otherwise an in-flight step whose results
// were invalidated by a re-run of an earlier step would resurrect stale data.
export function settleRun(prev, stepId, token, latestToken, payload) {
  if (token !== latestToken) return prev
  return { ...prev, [stepId]: payload }
}
