# DRDL Mail — Intranet Portal

A modern, enterprise-grade **intranet email + operations portal** for the Defence Research and Development Laboratory (DRDL). Built as a **frontend-only** application (React + Vite + Tailwind + React Router + Lucide), with realistic enterprise layouts and sample data across every screen.

**Design language:** a *secure command console* — glassy dark panels on a deep navy grid, Space Grotesk display type, Inter UI, and JetBrains Mono for telemetry/data. The signature element is the **live secure-status ribbon** in the top bar (`SECURE INTRANET · NODE DRDL-HYD · live clock`).

> **Colour vision note:** every status palette deliberately avoids red/green semaphores. States are encoded with **cyan / amber / violet / sky** instead, so they stay distinguishable for red–green colour blindness.

---

## Run it

Requires **Node.js 18+**.

```bash
npm install
npm run dev      # starts Vite on http://localhost:5173 (opens automatically)
```

Other scripts: `npm run build` (production bundle to `dist/`), `npm run preview` (serve the build).

The app opens on **Vaartha** (`/home`) as a pre-signed-in demo user. Use the **profile menu → Sign out** to reach `/login`. Auth is **mock** — any mail ID and password sign you in.

---

## What's included

- **Shell** — collapsible sidebar (mobile drawer), top command bar with global search, live status ribbon, quick-action icons, theme toggle, profile menu, and a storage gauge.
- **Vaartha home** — breaking-news banner, animated wire ticker, stat console, defence/org news, project progress, upcoming meetings & hearings, circulars, weather, and quick actions.
- **Mailbox** — Inbox, Starred, Important, Sent, Drafts, Scheduled, Snoozed, All documents, Attachments, Spam, Trash, and custom label folders. Gmail-style list (select / star / mark important / read state / attachment indicator / preview), toolbar, reading view (Reply / Reply all / Forward / Print / attachments), and a docked **Compose** window (To/Cc/Bcc, formatting toolbar, send / schedule / save draft).
- **Calendar** — month / week / day views with create, edit, and delete; upcoming-events sidebar; event types (meeting / hearing / reminder / conference).
- **Contacts** — searchable directory with add / edit / delete and one-click mail.
- **Tasks** — drag-and-drop kanban (Pending / In progress / Completed) with add and delete.
- **Reports** — sent-vs-received, storage split, top senders, engagement trends (hand-rolled SVG/CSS charts — no chart library).
- **Admin** — user management (create / edit / delete + mail-ID assignment), departments, mail analytics, and an audit log.
- **Settings** — Profile, Security (password / 2FA / sessions), Appearance (dark ⇄ light), Notifications.
- **Profile**, **Notifications center** (filter / search / mark all read), **404**, and **auth** screens (login / signup / forgot-password).
- States covered: **loading skeletons**, **empty states**, **error page**, smooth transitions, full **dark + light** mode, responsive to mobile.

---

## Project structure

```
src/
  components/        # shell (Sidebar, TopNav, StorageCard)
    ui/              # reusable kit (Button, Card, Badge, Avatar, Modal, Input, Charts, …)
    mail/            # MailRow, MailToolbar, ComposeModal
  layouts/           # MainLayout (app shell) + AuthLayout (split-screen)
  pages/             # one screen per route
    auth/            # Login, Signup, ForgotPassword
  context/           # ThemeContext, AuthContext, ShellContext
  data/              # sample data (mail, users, news, events, tasks, notifications)
  utils/             # formatting helpers
  App.jsx            # routing
  index.css          # Tailwind + base styles / theme backdrops
```

The brief listed some additional folders (`features/`, `hooks/`, `services/`, `api/`, `assets/`, `styles/`). Since this is a UI-only build with no data layer yet, that responsibility is folded into `components/`, `context/`, `data/`, and `utils/` to keep the tree lean — the structure scales cleanly when those layers are added.

---

## Notes

- **UI only — no backend.** All actions (send, save, create user/event/task, etc.) operate on in-memory React state and reset on reload. Auth and theme persist to `localStorage`.
- **Fonts** load from Google Fonts at runtime. Fallback system fonts degrade gracefully offline; on a true air-gapped intranet, self-host the three families (Space Grotesk, Inter, JetBrains Mono) and drop the `<link>` in `index.html`.
- **Demo domain** is `@drdl.drdo.in`; all personnel, mail, and data are fictional.
- **Pairs with the Spring Boot + MySQL backend** built earlier (internal-only mail, JWT auth, message DTOs already shaped to match these screens). Happy to wire this frontend to it next.
