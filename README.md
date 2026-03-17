# Echo — Safe Classroom Communication

Echo is a dark-mode, vertical-first classroom communication web app concept inspired by Instagram/Snapchat interaction patterns while centering educator-student safety.

## Implemented features

- Login/signup flow for teachers, students, and school admins
- Enrollment mode for individual teacher or full-school onboarding
- Circles dashboard focused on teacher-student connection (not subject silos)
- Compact vertical video feed with safety verification states
- Recording surface with state toggles
- Text messaging with multi-file attachments (images, PDFs, docs, etc.)
- AI summary mode for quick interaction recaps
- Immutable interaction ledger (append-only, no delete action)
- Under-18 guardian digest trigger whenever a student with guardian info interacts

## Run locally

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.
