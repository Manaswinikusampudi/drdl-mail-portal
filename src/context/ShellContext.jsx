import { createContext, useContext } from 'react'

export const ShellCtx = createContext({ openCompose: () => {} })
export const useShell = () => useContext(ShellCtx)
