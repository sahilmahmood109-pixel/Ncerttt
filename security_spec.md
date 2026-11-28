# Know Your NCERT — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Strict Ownership**: Every document in `/users/{userId}` and its subcollections (`attempts`, `bookmarks`, `mistakes`, `notes`, `sessions`, `dailyActivity`) may ONLY be read or written by the authenticated, email-verified user whose `request.auth.uid == userId`.
2. **Master Gate Parent Existence**: Subcollection records cannot exist without an existing parent `/users/{userId}` document (verified via `exists()` on single-document operations).
3. **Identity Integrity**: Every document's `uid` field must strictly match `request.auth.uid` and the path `{userId}`, and remain immutable across updates.
4. **Temporal Integrity**: `createdAt` must equal `request.time` on creation and remain immutable on updates; `updatedAt` must equal `request.time` on creation and every update.
5. **Strict Schema & Bounds**: Every string has an explicit `.size()` ceiling matching `firebase-blueprint.json`; IDs match `^[a-zA-Z0-9_\-]+$`; enums are allowlisted; no shadow/ghost fields allowed (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update).
6. **Immutable Session Logs**: `/users/{userId}/sessions/{sessionId}` documents are append-only (never updated; only created or deleted during full progress reset).

## 2. The "Dirty Dozen" Adversarial Payloads (All MUST fail with PERMISSION_DENIED)
1. **Unauthenticated Read**: `GET /users/alice` with `auth = null`.
2. **Cross-User Read**: `GET /users/alice/attempts/ch1_q1` as `auth.uid = 'bob'`.
3. **Unverified Email Write**: `CREATE /users/alice` with `auth.uid = 'alice'`, `email_verified = false`.
4. **Shadow/Ghost Field Injection**: `CREATE /users/alice` including extra field `isAdmin: true`.
5. **Identity Spoofing**: `CREATE /users/alice/attempts/ch1_q1` with `uid: 'bob'` while `auth.uid = 'alice'`.
6. **Orphaned Subcollection Write**: `CREATE /users/alice/bookmarks/ch1_q1` when `/users/alice` does not exist.
7. **ID Poisoning**: `CREATE /users/alice/bookmarks/bad..id$with/chars` (violates `isValidId`).
8. **Client Timestamp Forgery**: `CREATE /users/alice/sessions/s1` with client-supplied `createdAt` != `request.time`.
9. **Immutable Field Tampering**: `UPDATE /users/alice/attempts/ch1_q1` attempting to alter `createdAt` or `questionId`.
10. **Value Poisoning (Oversized Note)**: `UPDATE /users/alice/notes/ch1_q1` with `note` string of 2,500 characters (exceeds 2000 limit).
11. **Invalid Enum Injection**: `UPDATE /users/alice/mistakes/ch1_q1` with `status: 'cheated'`.
12. **Immutable Session Mutation**: `UPDATE /users/alice/sessions/s1` attempting to inflate `score: 9999`.
