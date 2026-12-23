import { useCallback, useEffect, useState } from 'react'

const KEY = 'gowithus-plan'
const read = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? {}
  } catch {
    return {}
  }
}

/** Chosen services plus the enquiry draft. Kept for this browser tab, so a reload loses nothing. */
export function usePlan() {
  const [state, setState] = useState(() => {
    const saved = read()
    return {
      chosen: Array.isArray(saved.chosen) ? saved.chosen : [],
      draft: { name: '', email: '', message: '', ...saved.draft },
    }
  })

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage is optional */
    }
  }, [state])

  const toggle = useCallback(
    (id) =>
      setState((s) => ({
        ...s,
        chosen: s.chosen.includes(id) ? s.chosen.filter((x) => x !== id) : [...s.chosen, id],
      })),
    [],
  )
  const setDraft = useCallback((patch) => setState((s) => ({ ...s, draft: { ...s.draft, ...patch } })), [])
  const reset = useCallback(() => setState({ chosen: [], draft: { name: '', email: '', message: '' } }), [])

  return { ...state, toggle, setDraft, reset }
}
