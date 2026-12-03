// Verification harness specification for ORBIT Natural Foods Firestore rules.
// Evaluates the 12 adversarial payloads defined in security_spec.md against DRAFT_firestore.rules / firestore.rules.

export const DIRTY_DOZEN_CASES = [
  { id: 1, target: '/visitors', operation: 'list', auth: null, expected: 'PERMISSION_DENIED' },
  { id: 2, target: '/visitors/vis_01', operation: 'get', auth: null, expected: 'PERMISSION_DENIED' },
  { id: 3, target: '/leads', operation: 'list', auth: { uid: 'u2', email: 'buyer@other.com', email_verified: true }, expected: 'PERMISSION_DENIED' },
  { id: 4, target: '/leads', operation: 'list', auth: { uid: 'u1', email: 'pronixinternational@gmail.com', email_verified: false }, expected: 'PERMISSION_DENIED' },
  { id: 5, target: '/visitors/vis_01', operation: 'create', payloadExtra: { isVerified: true }, expected: 'PERMISSION_DENIED' },
  { id: 6, target: '/leads/lead_01', operation: 'create', payloadOverride: { status: 'quoted' }, expected: 'PERMISSION_DENIED' },
  { id: 7, target: '/leads/lead_01', operation: 'create', payloadOverride: { createdAt: 'client-time' }, expected: 'PERMISSION_DENIED' },
  { id: 8, target: '/visitors/bad id with spaces', operation: 'create', expected: 'PERMISSION_DENIED' },
  { id: 9, target: '/leads/lead_01', operation: 'update', auth: null, expected: 'PERMISSION_DENIED' },
  { id: 10, target: '/leads/lead_01', operation: 'update', auth: 'leader', mutatedImmutableField: 'email', expected: 'PERMISSION_DENIED' },
  { id: 11, target: '/admins/u2', operation: 'create', auth: { uid: 'u2', email: 'attacker@evil.com', email_verified: true }, expected: 'PERMISSION_DENIED' },
  { id: 12, target: '/visitors/vis_01', operation: 'delete', auth: null, expected: 'PERMISSION_DENIED' },
] as const;
