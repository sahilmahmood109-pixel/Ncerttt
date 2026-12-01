# Know Your NCERT — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Strict Ownership**: Every document in `/users/{userId}` and its subcollections (`attempts`, `bookmarks`, `mistakes`, `notes`, `sessions`, `dailyActivity`) may ONLY be read or written by the authenticated, email-verified user whose `request.auth.uid == userId`.
2. **Master Gate Parent Existence**: Subcollection records cannot exist without an existing parent `/users/{userId}` document (verified via `exists()` on single-document operations).
3. **Identity Integrity**: Every document's `uid` field must strictly match `request.auth.uid` and the path `{userId}`, and remain immutable across updates.
4. **Temporal Integrity**: `createdAt` must equal `request.time` on creation and remain immutable on updates; `updatedAt` must equal `request.time` on creation and every update.
5. **Strict Schema & Bounds**: Every string has an explicit `.size()` ceiling matching `firebase-blueprint.json`; IDs match `^[a-zA-Z0-9_\-]+$`; enums are allowlisted; no shadow/ghost fields allowed (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update).
6. **Immutable Session Logs**: `/users/{userId}/sessions/{sessionId}` documents are append-only (never updated; only created or deleted during full progress reset).
7. **Admin-Only Question Reports Inbox (`/questionReports/{reportId}`)**:
   - Any signed-in student with an existing `/users/{uid}` profile may `create` a report with `reporterUid == request.auth.uid`, `status == 'pending'`, `adminNote == ''`, and `adminEmail == 'sahilmahmood109@gmail.com'`.
   - Students can NEVER `get`, `list`, `update`, or `delete` documents in `/questionReports/{reportId}`.
   - Only the verified admin (`sahilmahmood109@gmail.com` with `email_verified == true` or registered in `/admins/{uid}`) can `get`, `list`, `update` (`status` / `adminNote`), or `delete` reports.
8. **Admin-Authored Live Question Overrides (`/questionOverrides/{questionId}`)**:
   - Only `isAdmin()` can `create`, `update`, or `delete` documents in `/questionOverrides/{questionId}`, with full `isValidQuestionOverride` validation (including total array bounds on `options`, `correctIndex < options.size()`, zero PII fields, and `status == 'published'`).
   - All students (signed-in and guest devices) may `get` or `list` published question overrides (`existing().status == 'published'`).
9. **Admin-Uploaded Short Note PDFs (`/shortNotePdfs/{noteId}` & `/shortNotePdfs/{noteId}/chunks/{chunkId}`)**:
   - Only `isAdmin()` can `create`, `update`, or `delete` metadata in `/shortNotePdfs/{noteId}` and binary base64 chunks in `/shortNotePdfs/{noteId}/chunks/{chunkId}`.
   - All students (signed-in and guest devices) may `get` or `list` published short note PDFs (`existing().status == 'published'`) and their chunks (`existing().noteId == noteId`).
10. **Admin-Only User Sign-Up Directory (`/userSignups/{userId}`)**:
   - Strictly isolated from private study subcollections (`attempts`, `notes`, `mistakes`, `bookmarks`, `sessions`, `dailyActivity`).
   - Only `isOwner(userId)` can `create` or `update` their own `/userSignups/{userId}` registration record with `uid == request.auth.uid == userId` and `adminEmail == 'sahilmahmood109@gmail.com'`.
   - Students can NEVER `get` or `list` other users' `/userSignups` documents; only `isBootstrappedAdmin()` (filtering by `existing().adminEmail == request.auth.token.email`) can `list` all user sign-up records.
11. **Admin Live Announcements & Question of the Day (`/appAnnouncements/{announcementId}`)**:
   - Only `isAdmin()` can `create`, `update`, or `delete` documents in `/appAnnouncements/{announcementId}` with strict `isValidAppAnnouncement` schema validation.
   - All students (guest and signed-in) may `get` or `list` published announcements (`existing().status == 'published'`).

## 2. The "Dirty Dozen" Adversarial Payloads (All MUST fail with PERMISSION_DENIED)
1. **Unauthenticated Read**: `GET /users/alice` with `auth = null`.
2. **Cross-User Read**: `GET /users/alice/attempts/ch1_q1` as `auth.uid = 'bob'`.
3. **Non-Admin Question Report Read/List**: `LIST /questionReports` or `GET /questionReports/rep_1` as a regular student (`auth.token.email = 'student@gmail.com'`).
4. **Admin Email Spoofing Without Verification**: `LIST /questionReports` with `auth.token.email = 'sahilmahmood109@gmail.com'` but `email_verified = false`.
5. **Identity Spoofing on Report Creation**: `CREATE /questionReports/rep_1` with `reporterUid: 'bob'` while `auth.uid = 'alice'`.
6. **Orphaned Subcollection/Report Write**: `CREATE /questionReports/rep_1` when `/users/alice` does not exist.
7. **ID Poisoning**: `CREATE /users/alice/bookmarks/bad..id$with/chars` (violates `isValidId`).
8. **Client Timestamp Forgery**: `CREATE /questionReports/rep_1` with client-supplied `createdAt` != `request.time`.
9. **State Shortcutting on Report Creation**: `CREATE /questionReports/rep_1` with `status: 'resolved'` or non-empty `adminNote`.
10. **Value Poisoning (Oversized Suggestion)**: `CREATE /questionReports/rep_1` with `suggestion` string of 2,500 characters (exceeds 1500 limit).
11. **Non-Admin Question Override Write**: `CREATE /questionOverrides/ch1_mcq_1` as a non-admin student (`auth.token.email = 'student@gmail.com'`).
12. **Immutable Report Field Tampering on Update**: Admin `UPDATE /questionReports/rep_1` attempting to alter `reporterUid`, `questionId`, or `suggestion`.
