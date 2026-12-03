# Security Specification — ORBIT Natural Foods Leader Desk

## 1. Data Invariants
1. **PII Isolation**: Visitor check-ins (`/visitors`) and buyer quote/contact leads (`/leads`) contain PII (`email`, `phone`, `company`, `country`). Unauthenticated users or non-admin authenticated users may NEVER `get`, `list`, `update`, or `delete` any visitor or lead record.
2. **Strict Creation Schema**: Public visitors and buyers may `create` new check-ins (`/visitors/{visitorId}`) or quote/contact leads (`/leads/{leadId}`) ONLY with strict key allowlists (`keys().hasAll(...)` and `keys().hasOnly(...)`), strict string `.size()` bounds, valid enum states (`status == 'new'`), and `createdAt == request.time`.
3. **Immutable Audit Fields**: Once created, `visitorId`, `leadId`, and `createdAt` cannot be modified.
4. **Admin Verification**: Leader Desk read/list/triage access requires `request.auth != null && request.auth.token.email_verified == true` AND verification against the bootstrapped owner email (`pronixinternational@gmail.com`) or `/admins/{uid}` record. `allow list` never uses `get()` or `exists()` lookups.

## 2. Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Public `list` on `/visitors` -> PERMISSION_DENIED (prevents PII scraping).
2. Public `get` on `/visitors/{id}` -> PERMISSION_DENIED (prevents PII access).
3. Non-admin signed-in user `list` on `/leads` -> PERMISSION_DENIED.
4. Unverified admin email (`email_verified: false`) `read` on `/leads` -> PERMISSION_DENIED.
5. Visitor `create` with shadow field (`{ ..., isVerified: true }`) -> PERMISSION_DENIED (`hasOnly` rejection).
6. Lead `create` pre-setting `status: 'quoted'` instead of `'new'` -> PERMISSION_DENIED.
7. Lead `create` injecting client-spoofed `createdAt` instead of `request.time` -> PERMISSION_DENIED.
8. Visitor `create` with oversized `fullName` (> 100 chars) or junk doc ID (`1.5KB` or invalid chars) -> PERMISSION_DENIED.
9. Public `update` on `/leads/{id}` -> PERMISSION_DENIED.
10. Admin `update` on `/leads/{id}` attempting to overwrite `createdAt` or `email` -> PERMISSION_DENIED (`affectedKeys().hasOnly` restriction).
11. Non-admin `create` on `/admins/{uid}` attempting privilege escalation -> PERMISSION_DENIED.
12. Public `delete` on `/visitors/{id}` or `/leads/{id}` -> PERMISSION_DENIED.
