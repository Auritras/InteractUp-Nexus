import { useEffect, useState } from 'react'
import { TABS } from './content'

const ids = new Set(TABS.map((t) => t.id))

function read() {
  const id = window.location.hash.replace(/^#\/?/, '').split('/')[0]
  return ids.has(id) ? id : 'home'
}

export const href = (id) => `#/${id}`

export function useRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => {
      setRoute(read())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
