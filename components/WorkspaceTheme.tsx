'use client'

import { useEffect } from 'react'
import { enterWorkspaceTheme } from '@/lib/theme'

/** Montato nello spazio di lavoro: attiva il tema scelto dall'utente, che non vale per le pagine pubbliche. */
export default function WorkspaceTheme() {
  useEffect(() => enterWorkspaceTheme(), [])
  return null
}
