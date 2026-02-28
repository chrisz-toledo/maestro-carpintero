// src/engine/plans/generatePlan.ts

import type { Plan } from './type'
import { OperationId } from '../operations/types'

// ⚡ Bolt: Cache static plan to prevent unnecessary object allocation and garbage collection
// on every call. Uses lazy initialization to avoid upfront cost if never used.
let cachedSimpleBoxPlan: Plan | null = null

export function generateSimpleBoxPlan(): Plan {
  if (!cachedSimpleBoxPlan) {
    cachedSimpleBoxPlan = {
      id: 'simple-box',
      steps: [
        { id: 'layout', operationIds: ['op-mark-layout'] as OperationId[] },
        { id: 'cut', operationIds: ['op-crosscut-plywood', 'op-rip-plywood'] },
        { id: 'assemble', operationIds: ['op-apply-adhesive', 'op-clamp-assemble', 'op-drive-screw'] },
        { id: 'finish', operationIds: ['op-sand-edge'] },
      ],
    }
  }
  return cachedSimpleBoxPlan
}