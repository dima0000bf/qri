import { useEffect, useRef } from 'react'

export function useMount(fn: VoidFunction) {
  useEffect(() => void fn(), [])
}
export function useUnmount(fn: VoidFunction) {
  const ref = useRef(fn)
  ref.current = fn

  useEffect(() => {
    return () => void ref.current()
  }, [ref])
}
