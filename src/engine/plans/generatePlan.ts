// src/engine/plans/generatePlan.ts

import type { Plan } from './type'
import { OperationId } from '../operations/types'

let cachedSimpleBoxPlan: Readonly<Plan> | null = null;

export function generateSimpleBoxPlan(): Readonly<Plan> {
  // Optimization: Lazy-initialize and cache the plan to avoid re-allocation
  // on every call. This reduces GC pressure for this static data structure.
  if (!cachedSimpleBoxPlan) {
    const plan: Plan = {
      id: 'simple-box',
      steps: [
        { id: 'layout', operationIds: ['op-mark-layout'] as OperationId[] },
        { id: 'cut', operationIds: ['op-crosscut-plywood', 'op-rip-plywood'] },
        { id: 'assemble', operationIds: ['op-apply-adhesive', 'op-clamp-assemble', 'op-drive-screw'] },
        { id: 'finish', operationIds: ['op-sand-edge'] },
      ],
    };

    // Deep freeze for development safety to prevent shared mutable state bugs
    if (typeof process !== 'undefined' && process.env && process.env.NODE_ENV !== 'production') {
      Object.freeze(plan);
      plan.steps.forEach(step => Object.freeze(step));
    }

    cachedSimpleBoxPlan = plan;
  }
  return cachedSimpleBoxPlan;
}
