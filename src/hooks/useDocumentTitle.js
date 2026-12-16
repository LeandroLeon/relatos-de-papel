// Responsable: P1
import { useEffect } from 'react'

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Relatos de Papel` : 'Relatos de Papel'
  }, [title])
}
