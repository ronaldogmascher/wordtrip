import { useSyncExternalStore } from 'react'
import { getSyncState, subscribeSync } from './sync.ts'

/** The sync status of this device, updated live. */
export const useSyncState = () => useSyncExternalStore(subscribeSync, getSyncState)
