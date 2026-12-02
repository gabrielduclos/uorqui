# Changelog

The Uorqui social platform uses [Semantic Versioning](https://semver.org/) for its application workspace manifests. The suffix `-beta.N` marks a **pre-release**, not a stable or generally available product.

## [Unreleased]

All subsequent changes must increase the version in all three npm manifests and update both changelogs. See [release policy](docs/en/versions.md).

## [0.1.0-beta.52] — 2026-12-02

- **Neon compute conservation:** separate periodic Render liveness from database readiness; align background mail polling (15 minutes by default) and durable R2 cleanup (30 minutes); release PostgreSQL LISTEN connections when the last SSE subscriber disconnects, including disconnect during community subscription setup.
- **Tradeoff:** background mail notifications and physical R2 erasure may take longer; foreground operations and authenticated data access remain unchanged. No database migration or deletion.
- **Verification:** regression coverage for background scheduling and listener lifecycle; check actual Render health path and Neon idle behavior after deployment.

## [0.1.0-beta.51] — 2026-11-13

- **Notification navigation:** system notification clicks focus the existing app and open their destination internally, including background mobile, installed PWA and desktop windows. The app acknowledges receipt through a MessageChannel; an unresponsive/suspended client falls back to URL navigation after three seconds, and a closed app opens from its deep link.
- **Tests:** visible/background navigation for DM, channel, invitation, activity and email; acknowledgement, timeout, stale client, window selection, cold start and external-origin rejection.
- **Migration:** none. Physical-device verification remains necessary for platform-specific suspension behavior.

## [0.1.0-beta.50] — 2026-11-11

- **Office documents in private chats:** private conversations now accept Word (.doc/.docx), Excel (.xls/.xlsx) and PowerPoint (.ppt/.pptx) up to 50 MB, just like community channels. The attachment picker, composer, Fastify API and Cloudflare Worker upload allowlists are synchronized. Office ZIP/OpenXML and OLE signatures are checked for both direct and community messages. Downloads remain private to conversation participants and Office files are served as downloads, not inline executable content.
- **Android Back in landscape and tablets:** preserve native app history even when an Android viewport is wider than 767 px; installed standalone PWAs remain navigable at larger widths.
- **Regression tests:** six Office MIME types with signed DM message creation, unauthorized/unsigned rejection, shared file signature validation and Android wide-screen navigation.
- **Migration:** none.

## [0.1.0-beta.49] — 2026-11-11

- **Direct-message date filters:** private conversations now display the same calendar-day separators and clickable period selector as community channels: Today, Yesterday, Last 7 days, This week, Last week, This month and Custom date range. Filtering queries the full authenticated message history with 100-message pagination rather than the local recent-message cache; browsing filtered history does not trigger automatic scroll or read acknowledgments.
- **Android PWA system Back:** the main modules, private conversations, community/channel views and opened email messages now contribute to same-tab navigation history. Android's Back button restores the preceding view instead of immediately leaving the PWA; in-app back buttons for chat, channels and email use that same navigation flow. Normal URL-based profile and notification deep links remain intact.
- **Office files in communities:** channel attachments accept Word (.doc/.docx), Excel (.xls/.xlsx) and PowerPoint (.ppt/.pptx) up to 50 MB. Frontend picker, composer validation, Worker upload checks and authenticated community API allowlists are synchronized. The Worker checks ZIP/OLE magic signatures and serves Office files as attachments, subject to existing channel permissions. Private-message Office uploads are unchanged.
- **Regression tests:** direct-message history date authorization, range validation, no automatic read; Android history behavior and UI hooks; authenticated Office upload/download, file signature validation and anonymous denial.
- **Migration:** none.

## [0.1.0-beta.48] — 2026-11-11

- **Community members for everyone:** accepted community members, including regular members, can tap the member count under the community name to open a read-only directory modal. It lists names, @handles, roles and allowed profile pictures, includes in-modal search and clickable profile links, and works on mobile and desktop without leaving the community.
- **Member-only API:** GET /api/v1/communities/:id/members requires an authenticated, current community membership. It excludes blocked/banned accounts, masks private profile information according to visibility and friendship, and does not expose moderation permissions, private channel grants or internal IDs.
- **Management remains restricted:** moderation actions such as changing roles, channel grants, removing or banning users stay in the existing Moderation panel.
- **Tests:** directory membership checks (anonymous, outsider, member, owner, former member), response shape and UI counter/modal wiring.
- **Migration:** none.

## [0.1.0-beta.47] — 2026-11-11

- **Open-email actions:** the message reader header now offers **Delete** (moves to Trash) and **Mark as spam** beside New and Reply. On smaller screens, the same four actions appear as accessible, labeled icons to fit the header. Actions use the existing provider-aware, authenticated single-message move endpoint; the reader closes only after a confirmed successful move, updates the inbox/unread badges and provides an inline error on failure.
- **Custom channel date ranges:** replaced the **Older** option in the date-divider filter with **Custom date range…**. Choose Start date and End date in an accessible dialog; both endpoints are validated, inclusive of the whole final local-calendar day (including daylight-saving transitions). The existing server-side message search and channel permissions still apply.
- **Tests:** source regression for reader actions and server endpoint, manual date validation (including invalid/leap dates), inclusive local bounds and API query parameters.
- **Migration:** none; UI and existing provider/API endpoints only.

## [0.1.0-beta.46] — 2026-11-11

- **Name-only mentions:** confirming an @mention removes the @ typing trigger from the displayed name in both the composer and published channel messages; the name remains a clickable link to the correct user profile.
- **Identity preserved:** before posting, the app serializes the selected name to its canonical @username. Hover/title and screen-reader labels expose that username, while existing permission and notification rules remain unchanged.
- **Tests:** name-only insertion, sentence preservation, cursor placement, stable handle serialization and rendered links.
- **Migration:** none; frontend-only adjustment.

## [0.1.0-beta.45] — 2026-11-11

- **Mentions by display name:** picking a channel member now inserts their first and last name into the message composer (e.g. `@Jessica Pigari`) instead of their username. The editor tracks the selected member's exact handle independently from the visible text.
- **Clickable sent mentions:** channel messages render the display name as a profile link. Hover/title and the accessible label preserve the underlying `@username`, while opening the profile provides its identity. Unauthorized users are not transformed into mention links, and private profile names remain protected by the existing channel roster.
- **Stable notification identity:** text and file/location captions are serialized back into the canonical `@handle` before posting, keeping the current backend mention notifications and permission checks unchanged. Typing around a selected mention keeps the binding; editing inside its name invalidates the binding rather than silently notifying the wrong account.
- **Tests:** name insertion, mid-sentence text, multi-mention cases with duplicate names, editing, media captions and actual rendered HTML links.
- **Migration:** none; the API continues storing ordinary `@handle` references.

## [0.1.0-beta.44] — 2026-11-11

- **Channel date separators as filters:** the date divider stays directly before the first message of that local calendar day and scrolls with its messages instead of sticking to the top. Its date pill (e.g. Today / Yesterday / Last week) is the clickable trigger for the existing period filters, keeping the entire control inside the divider.
- **Search from the channel header:** a magnifying-glass icon beside the channel title opens the search field immediately below the header. Tap the same icon again or the close control to hide it and clear its query. The old permanent search/filter toolbar is removed.
- **Filter recovery:** an empty filtered result includes actions to clear the date filter or search phrase. Channel changes close search and reset its scope; existing server-side channel permissions and historical search remain unchanged.
- **Regression coverage:** UI structure tests protect the inline date picker, natural scrolling and header search toggle.
- **Migration:** none; UI-only refinement.

## [0.1.0-beta.43] — 2026-11-11

- **Authorized channel mentions:** the @member picker uses a channel-specific, server-gated roster rather than every community member. Closed channels require explicit grant; password-protected channels require an unlock (owner/admin bypass). Blocks and bans are excluded. Suggestions refresh on channel changes, and unauthorized @handles in messages remain plain text rather than profile links. Server-side mention alerts already enforce channel access rules.
- **Channel history search and date filters:** sticky day separators such as Today, Yesterday and Last week. A compact search field and period selector find older messages through a permission-gated API, not only the latest 100 cached messages; load earlier results as needed. Filters use the viewer's local calendar.
- **Clickable channel description links:** valid HTTP/HTTPS URLs in the pinned description use the existing safe message-link renderer and app-aware invitation routing.
- **Tests:** channel rosters across grants/unlocks/revocation, permission-gated message search, local date ranges, grouping and URL encoding.
- **Migration:** none; existing ACL and timestamp columns are reused.

## [0.1.0-beta.42] — 2026-11-11

- **Community mentions inside sentences:** fixed the inline @mention autocomplete so it recognizes triggers after whitespace or punctuation (for example, `Bom dia @ana`), including when editing in the middle of an existing sentence.
- **Caret and text preservation:** selecting a suggestion replaces exactly the current @handle without discarding surrounding words, keeps cursor position and inserts a separator when needed. Selecting a different cursor position recalculates the active mention; email addresses do not trigger suggestions.
- **Display and notifications:** message mention links now recognize uppercase handles as well. The existing backend recipient authorization and notification checks remain unchanged.
- **Regression tests:** added coverage for inline triggers, punctuation, email false positives, editing mid-handle and insertion spacing. Test in desktop and mobile browsers before relying on mention suggestions during IME input.
- **Migration:** none; frontend-only fix.

## [0.1.0-beta.41] — 2026-11-11

- **Reorder community channels:** owners and admins can drag channel rows or use accessible up/down buttons in Moderation → Channels. The editor groups text, voice and meeting channels, with an explicit Save order action.
- **Persistent shared order:** a new authenticated PUT endpoint validates the full list, limits changes to owners/admins and writes positions transactionally. The community API returns channels in saved order and notifies active members through SSE; new channels are appended.
- **Migration:** run Drizzle `0047_community_channel_order` before deploying the API. Existing channels keep their prior creation order through a one-time backfill. Roll back the API before reverting this additive column.
- **Preview build configuration:** adds an empty `previews` block to Wrangler so branch preview deployments can be built without inheriting production credentials or R2 bindings. Preview API/media functionality requires separate staging resources.
- **Tests:** integration checks cover authorization, stale/duplicate payload rejection, persistence, visibility to other members and append behavior; a focused Web UI test covers within-category moves. Real-device drag/drop and database migration still require deployment validation.

## [0.1.0-beta.40] — 2026-11-10

- **Community navigation cleanup:** removed both redundant “Unread messages” summary cards from the community list and channel sidebar, including the prominent panel above channel entries.
- **Indicators kept:** unread badges beside each channel and community, the main notification bell, the notifications inbox and PWA app badges remain intact. No changes to unread tracking, database, APIs or push delivery.
- **Regression test:** checks that the summary panels are absent while channel-level unread indicators remain, included in Web UI CI.

## [0.1.0-beta.39] — 2026-11-10

- **15-day username change cooldown:** account owners can change their unique @handle at most once per rolling 15 days. Initial onboarding does not consume a change; saving without modifying the handle does not extend the cooldown. The server enforces an atomic conditional update, returns HTTP 423 with the next eligible timestamp on rejection, and the profile editor disables changes with a localized eligibility notice.
- **Data migration:** Drizzle migration `0046_username_change_cooldown` adds a nullable timestamp to `users`, retaining existing accounts and giving them one initial permitted change. Run migrations before deploying the new API; rollback requires reverting the code before dropping the column. Other profile fields remain editable while a username is locked.

- **Consistent user names:** app surfaces display only the first and last elements of a user's display name (for example, "Gabriel Axel Fernando de Oliveira Duclos" becomes "Gabriel Duclos"). The full saved name remains visible in the user's profile, including public profile pages and profile editing.
- **Coverage:** direct conversations and previews, community channels and replies, member mentions, contact searches/results, blocked accounts, moderation, notifications, sidebars and voice/video meeting participants use the same shared presentation formatter. Web Push sender titles and community-invitation actor names use the equivalent server-side display rule.
- **No data migration:** existing full names, unique @handles, name-based search, API responses and stored user records remain unchanged. Only presentation strings change (React tooltips, accessible labels and Web Push text); storage and API schemas are unaffected.
- **Tests:** new name-formatting unit cases (multiple/single names, whitespace, accents and missing values) run in Web UI CI alongside typecheck/build. Review actual responsive screens, meeting video labels and PWA notifications on devices; those end-to-end checks are still pending.

## [0.1.0-beta.38] — 2026-11-10

- **Balanced product and portfolio presentation:** reorganized the bilingual READMEs as product entry points with functionality, user workflows, architecture, local setup, operational maturity and a dedicated portfolio link rather than a portfolio-first narrative.
- **Documentation navigation:** created English/Portuguese documentation hubs grouping product modules, technical setup, security/operations, releases and the separate engineering case study. Readers can follow paths relevant to users, contributors, operators or recruiters.
- **Portfolio preserved, not duplicated:** the existing technical case study remains available for inspectable implementation evidence, trade-offs and transparent use of AI-assisted tools. The main README keeps its focus on Uorqui itself.
- **Version consistency:** bumped the three npm manifests and synchronized the current-release references in major guide headers and the case study.
- **Impact:** docs and version metadata only; no production runtime, DB schema, API, authorization, Cloudflare configuration or deployment behavior modified. Check the links and navigation in both languages; real-device and integration acceptance remains outstanding.

## [0.1.0-beta.37] — 2026-11-10

- **Portfolio-first documentation:** reorganized the English and Portuguese READMEs around the product problem, current capabilities, architecture, evidence and beta limitations; moved detailed technical context into a new bilingual [engineering case study](docs/en/portfolio.md).
- **Verifiable technical narrative:** linked to actual frontend/backend modules, Drizzle migrations, tests, delivery workflows and architectural decisions. Disclosed AI-assisted development, clarified that performance/adoption/production-readiness claims require evidence, and listed realistic follow-up validations.
- **Correct operational status:** documented that the broad Cloudflare per-IP API rate-limit rule created on November 10 was **disabled the same day**; DDoS, managed Cloudflare security and backend auth protections remain unchanged. The original 429 source is still unconfirmed.
- **Accuracy fixes:** clarified meeting links vs. restricted-channel invitations and the 60-minute **per-session** meeting deadline; removed the claim that the global feed still exists and refreshed outdated technical-guide beta headers.
- **Scope:** documentation and manifest version updates only. No application runtime, API schema, database migration or deployment change. Review the links and statements in both languages; real-device and production validation remain open.

## [0.1.0-beta.36] — 2026-11-10

- **Single-flight account bootstrap:** `App` and `AuthPanel` now share `GET /api/v1/me` requests, eliminating overlapping requests on initial load and during React StrictMode. Successful responses are reused in the same tab for up to 8 seconds, 401 for 2 seconds; 429, 5xx and network errors are **never cached**. Each consumer receives an independent response clone.
- **Fresh auth transitions:** successful login and onboarding bypass old session snapshots; logout, account deletion and profile update invalidate them. One consumer abandoning a request never aborts another consumer. All protected endpoints still authorize the session server-side.
- **Privacy-safe in-tab diagnostics:** `window.__uorquiAuthDiagnostics()` reports actual `/api/v1/me` network calls in the last 60 seconds, deduplications, cache hits, 429s and most recent HTTP status. Does not track other endpoints, other tabs or other users on the same Wi-Fi; contains no IP addresses, emails or cookies.
- **Render production review:** returned logs for 2026-11-10 11:30–12:30 BRT include four incoming `GET /api/v1/me` requests, no direct `GET /api/auth/get-session`, and no confirmed 429 in that excerpt. **The Cloudflare WAF rate-limit rule was introduced after the original 429 incidents; it cannot explain their onset.** It may affect later traffic from shared public IPs, but the original cause remains unconfirmed.
- **Actual per-account Render counts:** the API emits an `Account probe volume` aggregate about once per minute when `/api/v1/me` is used, including total queries, distinct accounts, maximum and average per account, and up to five HMAC-pseudonymized busiest accounts. It excludes raw account IDs, emails, cookies and IP addresses; counters reset on process restart.
- **Render Free may return 429 directly:** Render's official troubleshooting guide (`https://render.com/docs/troubleshooting-deploys`) confirms that inbound traffic limits for Free instances are significantly lower and can produce HTTP 429 before an application receives a request. This is a plausible cause of the original incidents, not yet proven by current logs.
- **429 attribution:** Fastify marks its own throttling with `x-uorqui-rate-limit-scope: application`, separately from Better Auth. The browser retains up to 20 recent 429 responses, queryable via `window.__uorquiRateLimitDiagnostics()`. Each entry reports a sanitized route and whether the response was explicitly forwarded from Render (`x-uorqui-upstream-429: 1`) or has an unknown/edge origin, never exposing query strings, request bodies, IDs, IPs or cookies. A missing header does not prove the WAF generated the error.
- **Regressions:** new tests for single-flight requests, 401/429/503 behavior, fresh identity, cancellation and diagnostic counters. CI includes tests; no schema migration or increased request limits.

## [0.1.0-beta.35] — 2026-11-10

- **429/client IP audit:** the Worker → Render → Better Auth chain previously relied on an unverified `CF-Connecting-IP` header. Fastify's transport IP may identify the Render proxy, not the visitor. Actual live IP distribution cannot be confirmed without Render logs.
- **Verified visitor address:** the Worker now signs Cloudflare's incoming visitor IP with HMAC-SHA256 using the already shared `DM_ATTACHMENT_PROOF_SECRET`, binding the signature to the method, URL pathname and timestamp. Render validates the signature within a 120-second window, rejects injected headers, and passes only a server-created IP header into Better Auth. Direct Render traffic falls back to its transport IP.
- **Shared office networks:** the read-only `/get-session` path supports 240 requests per minute per public IP, while the default 60/min and stricter sign-in/registration rules remain enforced. Different users behind the same NAT can still legitimately have the same public address.
- **Private diagnostics:** auth responses include `x-uorqui-ip-source` (`verified-cloudflare`, `transport`, `unavailable`). Better Auth 429 responses include `x-uorqui-rate-limit-scope: better-auth`; the Worker retains `x-uorqui-upstream-429: 1`. Error logs use only an abbreviated, pseudonymous HMAC key, never the raw visitor IP.
- **Tests/deployment:** cross-runtime regression coverage for separate clients, IPv6, forged headers, expired signatures and mismatched paths/methods. No database migration. **Verify `verified-cloudflare` in response headers after both frontend Worker and API are deployed.**

## [0.1.0-beta.34] — 2026-11-10

- **Reusable meeting link, distinct from channel invitation:** the meeting screen now shares a stable `/?community=<id>&channel=<id>&meeting=1` URL. It may be used by any number of already-authorized channel members; it never consumes or issues a channel-invite token, enrolls a user or grants channel permission. Login, membership, private-channel ACL/password and meeting approval remain server enforced. Opening a link displays the meeting room without automatically enabling microphone or camera.
- **One-hour meeting session limit:** a shared PostgreSQL `meeting_expires_at` deadline starts when the first admitted participant joins a meeting. Later participants and reconnects use the same deadline. Expired meetings can no longer refresh heartbeat, fetch session state, appear in presence or negotiate WebRTC. Starting a new meeting after everyone leaves (or expiration) creates a fresh one-hour window.
- **Countdown on both layouts:** a live `60:00` timer is shown in the expanded meeting and floating call, turns prominent during the final five minutes and automatically disconnects/cleans up local media at zero, including after a PWA resumes from background.
- **Migration and checks:** additive `0045_meeting_one_hour_deadline.sql` plus matching Drizzle snapshot and migration journal. Unit/regression tests verify reusable URL semantics, absolute countdown and backend authorization/deadline guards. **Migration 0045 applied and verified on the Uorqui Neon main database on 2026-11-10.** Real-device multi-user/WebRTC validation is still required.

## [0.1.0-beta.33] — 2026-11-10

- **General channel opens at the newest message:** the initially visible desktop text channel now runs the same automatic anchoring as manually selected channels; user-directed history scrolling remains in control.
- **Secure restricted-channel invitations:** only owners, admins and authorized moderators can generate single-use links expiring after 24 hours. Explicit acceptance grants membership and access to only that channel; channel passwords and meeting approval are unaffected.
- **Direct invites bound to accounts:** sending a channel invitation via DM creates a new token bound to the recipient user ID; shareable one-use tokens can be revoked by the issuer.
- **Security:** 256-bit unpredictable token stored only as a SHA-256 digest; carried in the URL fragment, accepted only after login, and checked for origin, issuer role, account binding, bans and expiry. Atomic row-locked redemption and 10 outstanding links per issuer/channel.
- **Database and QA:** additive migration `0044_restricted_channel_invites.sql` applied to Neon main and recorded in Drizzle; regression checks added to CI. See [restricted channel invitation security](docs/en/restricted-channel-invitations.md). Real-device end-to-end invitation testing is still pending.

## [0.1.0-beta.32] — 2026-11-10

- **Cloudflare Free rate limit activated in production:** one zone-level `http_ratelimit` WAF rule protects `/api/*` from bursts of over **120 requests per 10 seconds per source IP and Cloudflare colo**. Blocks for **10 seconds**, then permits new requests. Uses the Free plan's available rule; no subscription upgrade needed.
- **Preserves chat availability:** excludes `/api/v1/dm/events`, `/api/v1/communities/events` (SSE) and public `/api/v1/status`. Health endpoints are outside `/api/*`. No application request contracts, R2 bucket rules, or database tables were changed.
- **Operations and rollback:** complete rule expression, Cloudflare ruleset/rule IDs, diagnostics, shared-IP considerations and Cloudflare-side rollback are documented in [Cloudflare rate limiting](docs/en/cloudflare-rate-limiting.md). A Git code rollback does not disable an active Cloudflare rule.
- **Scope:** mitigates abnormal API bursts but does **not** eliminate upstream provider HTTP 429 responses caused by Render limits.

## [0.1.0-beta.31] — 2026-11-10

- **HTTP 429 resilience:** login boot now requests public status, readiness, then session sequentially instead of firing concurrent probes. For rate-limited responses, it honors a bounded `Retry-After` with a 30–180 second backoff and shows a clear in-app message instead of an endless loading screen.
- **Less upstream load:** the Cloudflare Worker briefly caches only successful public `/api/v1/status` and `/health/ready` replies for 15 seconds per edge location. Private endpoints such as `/api/v1/me`, messages, and email are never cached. Non-200 and personalized responses are not cached.
- **Diagnostics:** forwarded upstream HTTP 429 responses include `x-uorqui-upstream-429: 1` and public probe responses include `x-uorqui-probe-cache: HIT|MISS`. This distinguishes an upstream limit from an edge-generated block in the browser Network panel.
- **Infrastructure note:** HTTP 429 is not generated by the Fastify application handlers or the Worker proxy; the upstream deployment/provider may throttle incoming traffic (especially lower-tier Render instances). These changes reduce retries and load, but cannot override a provider-level limit. No database migration.
- **Checks:** frontend backoff and cache/bootstrap regression tests are included in CI. Validate on Cloudflare and Render after publishing.

## [0.1.0-beta.30] — 2026-11-10

- **Optimistic channel profile picture:** pending channel messages immediately show the authenticated sender's name, @handle and avatar, including file attachments.
- **Unread-only email notifications:** the All and Email tabs hide read mail alerts. Marking mail read or moving it reconciles the persistent database event, and periodic mailbox polling reconciles recent external provider reads. New notifications/push are generated only for unread messages; API and frontend regression checks added.
- **One notification bell count:** aggregates unread direct messages, channel messages, community invitations, activity notifications and unread mail across connected accounts. The existing PWA app icon badge uses the same total when the platform supports native badging; the header badge displays `99+` above 99.
- **Photo compression before chat upload:** photos chosen from Gallery, Camera or pasted into the composer are processed on-device using a shared helper. JPEG/WebP/decodable HEIC photos are downscaled to a 2048 px maximum edge and saved as WebP quality 85% only if the converted file saves at least 10%; unsupported encoders and failures keep the original. GIFs, PNG screenshots and images sent via File remain untouched.
- **Safe sending:** the sender sees progress and may cancel before upload; compressed MIME type and filename are passed through existing DM and community attachment endpoints, without changing server contracts or offline DM outbox retries.
- **Checks:** test for unchanged images, image conversion, unsupported WebP and cancellation; CI now runs frontend typecheck, photo tests and build. No database migration. Real mobile camera and installed-PWA checks still pending.

## [0.1.0-beta.29] — 2026-11-09

- **Message timestamps change after midnight:** messages sent on the viewer's *current local calendar date* display only the time (e.g. `18:40`); previous days display a date and time (e.g. `08/11 18:40` in pt-BR), with the year included for messages from another calendar year. The original timestamp is preserved in the HTML `datetime` attribute.
- **One consistent rule:** applies to direct-message bubbles, conversation list latest activity, direct-message read receipt times, and community text/voice/meeting channel messages. The channel header no longer shows dates unnecessarily for today's messages.
- **Automatic rollover:** a shared per-message-list local-day clock refreshes at local midnight, and rechecks when a browser/PWA returns from the background. No timers per message; no reload needed. Timestamp rendering respects the user's locale and device timezone, not UTC day boundaries.
- **Verification:** new frontend timestamp tests cover same day, crossing local midnight, prior years, timezone boundaries, missing timestamps and next-midnight scheduling. Test runs in Web UI GitHub Actions, not the Cloudflare production build. Frontend only, no API/SQL/database migration.

## [0.1.0-beta.28] — 2026-11-09

- **Match mobile light header to the dark-theme layout:** revert the beta.27 light-only rule that incorrectly painted the mobile top header with the sidebar gray. Header now inherits the regular content-panel surface (`--kit-panel: #ffffff`), exactly as the dark mode uses its panel token; desktop header remains unchanged.
- **Keep mobile navigation distinct:** the opened hamburger drawer retains `--kit-sidebar: #ededed` and the outer workspace keeps its gray `--background`. Reading panels and channel lists stay white; dark mode stays unchanged.
- **Regression test and scope:** update Web UI CSS tests to prevent light-only/mobile header overrides while asserting the shared panel header and separate sidebar drawer tokens. Frontend CSS plus release docs only; no API, SQL or database migration. Test in browser and installed mobile PWA after Cloudflare deployment.

## [0.1.0-beta.27] — 2026-11-09

- **Mobile light navigation contrast:** the mobile top toolbar (hamburger, logo and notifications) now uses the same `--kit-sidebar: #ededed` light-theme background as the primary menu drawer and full outer canvas. Previously it was forcibly painted with the white reading-panel `--kit-panel` token, hiding the intended gray menu surface on mobile.
- **Primary mobile drawer:** remove its generic `bg-background` utility in favor of the semantic `bg-[var(--kit-sidebar)]` token, matching the desktop sidebar and the scoped UI Kit rule. All content panels, community/channel navigation and conversations remain on the white `--kit-panel` surface in light mode.
- **Scope, regressions and safety:** the mobile header override is **light-mode-only**; dark mode and desktop topbar backgrounds remain unchanged. Expand the Web UI CSS regression suite to catch the mobile topbar override and drawer token. Frontend style + documentation only; no API, SQL, or migration. Validate iOS/Android PWA after Cloudflare deployment.

## [0.1.0-beta.26] — 2026-11-09

- **Complete light-theme background alignment:** the beta.25 sidebar was gray (`#ededed`) but the parent app canvas and outer gutters still used `--background: #fafafa`. The signed-in light palette now uses `--background: #ededed` and `--workspace-rail: #ededed`, aligning the entire background (including the area behind and beside the menu, plus collapsed-sidebar gutters) with `--kit-sidebar: #ededed`.
- **White content surfaces preserved:** inset panels, channel navigation and conversation reading panes retain `--kit-panel: #ffffff`, so the full outer canvas contrasts clearly against the workspace. Dark theme colors remain unchanged; no individual page overrides or global root palette changes.
- **Tests and scope:** updated the existing CSS regression suite to assert aligned light canvas/menu/rail tokens and unchanged light panels and dark palette. UI Kit CSS and documentation only; no API, SQL, database migration or account behavior changes. Verify full-screen desktop (menu expanded/collapsed) and mobile in both themes.

## [0.1.0-beta.25] — 2026-11-09

- **Light theme primary menu contrast:** the desktop sidebar uses a subtly darker neutral gray (`--kit-sidebar: #ededed`, formerly `#fafafa`) to distinguish navigation from the white content panel. The mobile primary-menu drawer now uses the same semantic sidebar token.
- **Preserve other surfaces:** the dark theme remains unchanged (`--kit-sidebar: #181818`); the channel list, community rail and inset reading area keep their existing independent theme colors. Selected, hover and text styles remain unchanged.
- **Tests and scope:** added assertions to existing Web UI CSS regression tests covering the light sidebar token, mobile menu and unchanged white panel. CSS + documentation only; no API, database, authentication or SQL migration. Validate on desktop and mobile in both themes.

## [0.1.0-beta.24] — 2026-11-09

- **Actually unify channel navigation background:** fixed a higher-specificity rule in `apps/web/src/styles.css` that still set `--background` when the desktop sidebar was expanded, overriding the beta.23 UI Kit `--kit-panel` rule. The channel list (text, voice, meeting, creation, moderation) now inherits the same inset content surface as its header and adjacent content in dark and light themes, regardless of sidebar collapse state.
- **One semantic source of truth:** the existing signed-in selector in `apps/web/src/ui-kit/sprintrix.css` controls channel-pane color at all breakpoints; the global stylesheet now only sets the desktop column width. Main app sidebar and community icon rail remain unchanged.
- **Regression test:** new no-dependency Node test in Web UI CI verifies that the conflicting background declaration does not return and that the scoped UI Kit keeps `--kit-panel`. Version bump, READMEs, changelogs and UI Kit EN/PT updated. Frontend CSS/test/docs only; no API/SQL/migration.

## [0.1.0-beta.23] — 2026-11-09

- **Community channel list surface:** the section listing text, voice and meeting channels (including New channel and Moderation) now uses the same `--kit-panel` background as the surrounding inset workspace in both dark and light modes. The previous desktop override incorrectly used `--background`, making the section look like the outer canvas.
- **Navigation remains distinct:** the primary desktop/mobile menu continues using its existing `--kit-sidebar` / `--background` color and no selected item, hover, typography or border styling changes. The adjustment is centralized in the signed-in UI Kit CSS, without page-specific hardcoded colors.
- **Scope and verification:** CSS-only visual change, no API, auth or database changes; no migration. Verify desktop/mobile/PWA and theme switching. GitHub CI includes web typecheck/build, Worker check, API checks and PostgreSQL integration.

## [0.1.0-beta.22] — 2026-11-09

- **Channel opens at the latest message:** first entry into a text channel (or expanding a voice/meeting room's text chat) pins to the newest message. Opening with cached content, fetching the authoritative message list and late image/GIF/attachment layout changes no longer let programmatic scroll events cancel the initial bottom position.
- **Reader controls history:** only an actual wheel, touch, pointer, keyboard scroll or jump to an original reply message ends the initial anchor. When reading older messages, incoming messages or media resizing do not drag the reader back to the bottom. Returning to the bottom resumes follow behavior and clears the new-messages indicator.
- **Isolated by channel:** closing and reopening a channel, switching channels and hiding/expanding the voice text panel reset the opening behavior, avoiding scroll position carryover between channels.
- **Regression checks:** new `ChannelScrollBehavior` tests cover browser-generated scroll during initial layout, media resizing, manual scroll, resuming after reaching the bottom, and room switching. Run only in GitHub Web UI CI (full workspaces); Cloudflare production build remains `tsc && vite`. No API/database/migration changes. Real-browser desktop/mobile/PWA validation still recommended.

## [0.1.0-beta.21] — 2026-11-09

- **Cloudflare production build restored:** the web `build` script runs only TypeScript checking and Vite compilation. The instance-identity Node tests require the `tsx` loader, which Cloudflare Builds does not install when installing only the web workspace with Bun; these tests now run as a dedicated step in the GitHub Web UI workflow with full workspace dependencies. This unblocks publication of the persistent browser/PWA identity fix from beta.20.
- **Refresh lock release grace:** the Web Locks startup arbitration retries for up to two seconds while the previous document unloads, under the existing startup splash. This avoids a false **another instance** warning when refreshing the *same tab* during a short delayed Web Lock release, without silently taking over a genuinely open second tab. A bounded timeout still shows the real conflict.
- **Regression tests:** test delayed lock release on refresh, a concurrently open tab remaining blocked, and cancellation when navigation closes before acquisition. Existing account, category, takeover, DB/API/session and push rules remain unchanged. **No database migration.**
- **Verification:** run the GitHub version, web build with identity tests, API and PostgreSQL integration workflows; confirm the actual Cloudflare Build deployment after merge. Previous beta.20 GitHub CI success did not imply successful Cloudflare publication because of the missing `tsx` dependency.

## [0.1.0-beta.20] — 2026-11-09

- **Persistent browser/PWA identity:** the active-instance identifier is now stored locally per account and desktop/mobile category. Reopening the same browser or installed PWA and reloading a page no longer creates a different owner ID for the existing 60-second server lease, avoiding false “session already open” warnings.
- **One genuinely active tab:** an exclusive origin-scoped Web Lock prevents multiple live documents from sharing that stable identity. A second tab remains blocked; **Use this tab** explicitly steals the local lock and server ownership. Each live document gets a different page ID for BroadcastChannel takeover notifications. A BroadcastChannel presence check provides best-effort fallback in browsers without Web Locks.
- **Lifecycle/race safety:** closing/reloading frees the local browser lock while retaining the stable identity; pagehide never releases the server lease (avoiding a race with immediate re-entry), and pageshow re-acquires ownership. Initial claim and focus are deduplicated. Only the active document may release a lease on sign-out; a blocked tab cannot release the owner's shared browser lease. No changes to authorization, OAuth, push, API or SQL migration.
- **Tests:** new Node tests in the Web UI workflow cover persistent identity, account/category separation, storage failure, duplicate-tab exclusion, takeover, old release fencing, and BroadcastChannel fallback. First use after upgrading from beta.19 may still encounter the old random lease for up to 60 seconds; use **Use this tab** once if necessary.

## [0.1.0-beta.19] — 2026-11-09

- **Silent initial instance check:** after restoring the authenticated account, the desktop/mobile lease claim now runs under the existing Uorqui startup splash. The startup splash remains mounted until the claim resolves; users no longer see a separate **Checking active instance…** screen or an intermediate layout transition.
- **Clear outcomes:** successful claim opens the workspace directly. Conflict opens **Uorqui is already open** with **Use this tab**; network/server errors keep the fail-closed **Try again** option. Existing lease renewal, session preservation, takeover, SSE and 15-second reconciliation behavior remain unchanged.
- **Scope and testing:** frontend-only startup and blocker presentation, without SQL/API changes or migration. Verify authenticated cold/reloaded startup, second tab takeover, returning from background, network failure, desktop/mobile/PWA and the web build/typecheck.

## [0.1.0-beta.18] — 2026-11-09

- **One app instance per device category:** one active desktop document and one active mobile/PWA document per authenticated account, including different browsers. A second tab is paused instead of signing out; **Use this tab** explicitly takes control of that category. The prior owner is suspended (chat/SSE/media cleanup on unmount) without revoking its Better Auth login.
- **Atomic server lease:** PostgreSQL migration `0043_app_instance_leases.sql` adds one row per account + category. `POST /api/v1/instances/claim` atomically acquires/renews or returns `409 INSTANCE_IN_USE`; only explicit `takeover:true` may displace a live owner. Expired leases (60 s) can be recovered automatically; `/release` only releases the requesting instance. Write routes require a valid session and exact write origin. Missing migration temporarily permits normal operation during staggered deployment instead of locking out users; enable enforcement by applying migration before treating the limit as live.
- **Fast handover:** BroadcastChannel blocks the previous tab instantly within one origin. A new SSE `instance-lease` event notifies other browsers when an explicit takeover occurs; a 15-second heartbeat is the fallback. Transient network failures retry; repeated failures temporarily suspend the workspace without logging out. Mobile is detected from user agent (including desktop-mode iPadOS), independent of window width. An instance is a *document*, not a login session; this limits the app UI, not direct access to authenticated APIs by a malicious client.
- **Scope/testing:** integration tests cover user/session separation, independent desktop/mobile limits, origin validation, takeover, stale release, and expiry using disposable PostgreSQL. Re-test duplicated browser tabs, browser restart, iOS/Android PWA, desktop and mobile concurrently, voice call teardown and connectivity loss. Requires additive SQL migration; no existing session revocation or push permission changes.

## [0.1.0-beta.17] — 2026-11-09

- **Mail unread count accuracy:** Gmail now uses the authoritative `INBOX` label's `messagesUnread` field rather than the approximate `messages.list.resultSizeEstimate`. Outlook/IMAP continue with provider counts. The UI discards stale/out-of-order count refreshes started before a local read or move, synchronizes the shared badge on manual refresh and move, and avoids decrementing Inbox counts when reading Spam/Sent/Trash.
- **Server polling race:** successful read/batch-read/move actions timestamp their stored unread counts. A mail-poller snapshot started earlier cannot overwrite a newer action count when it completes later.
- **Push while already open:** a system notification clicked with a visible Uorqui tab now explicitly sends the deep-link destination to the running React app instead of relying on a browser navigate that may not reinitialize the app. Hidden/frozen/closed instances retain durable URL navigation. The signed-in shell also consumes incoming deep links on history, focus and page restoration.
- **Validation:** check single/batch reads, multiple linked accounts, provider refreshes, Gmail totals, notifications from a visible or background tab and closed PWA. Version and docs only besides the web/worker/API changes; no database migrations, authentication, R2 or mail-connection changes.

## [0.1.0-beta.16] — 2026-11-09

- **Language-aware community invitation:** the post-login invitation dialog, action labels, accessibility names, loading fallback and expired/banned/redeem error messages now use the app's active Portuguese/English locale. Initial locale follows `navigator.language`; an explicit saved language preference takes precedence. No bilingual slash-separated copy appears in the dialog, and joining still requires a click.
- **No redundant desktop notification opt-in:** `PwaFirstRun` offers the daily push permission reminder only while the browser permission is `default` (not yet granted or denied). A browser that already allows notifications will never see an 'Enable notifications' prompt solely because the push subscription is temporarily missing, syncing or errored. Reconnection remains a user action under Notifications → Settings → Push permission. Optional PWA install reminders remain separate.
- **Scope and verification:** frontend-only; no database, API, push schema or permission change. Validate English and Portuguese invitations (including switching language while the dialog is open), granted/denied/default browser permissions on desktop, and service-worker reconnection from Settings. Run Web UI build/typecheck, API and integration CI before merging.

## [0.1.0-beta.15] — 2026-11-09

- **Video compression refinements:** browser-side video preparation uses a maximum 1280×720 frame, ~1.3 Mbps video and 96 kbps audio, keeps the original when compression is unsupported or saves no significant space, and still enforces the existing 50 MB final upload limit. No increased R2 storage cap.
- **Visible and cancelable preparation:** during compression, the shared chat/channel composer shows the source size, live percentage progress, and an explicit Cancel control. Successful conversion reports original and final MB. Cancellation aborts before upload and frees local media resources; aborted metadata and playback setup no longer wait for the full timeout.
- **Power management:** when available, Screen Wake Lock is held temporarily during on-device video conversion and released afterward. Browsers/OS power policies may deny it.
- **Limits and validation:** source video selection remains up to 300 MB; the real-time browser encoder handles clips up to 180 seconds. Preserve audio and playback quality through real Safari iOS/PWA and Android/PWA tests; the integration CI only verifies code and API compatibility. No database/backend changes.

## [0.1.0-beta.14] — 2026-11-09

- **Voice recording:** the shared direct-message and channel composer requests a Screen Wake Lock while recording or paused, releasing it on stop, discard and unmount. It reacquires the lock when the page becomes visible; browser/OS restrictions may still prevent screen wake lock.
- **Edit channel in header:** owners/admins get Edit next to Invite in the channel header. It opens the existing Moderation → Channels editor for the selected channel, retaining server permission checks.
- **Gallery video compression:** Gallery accepts photos and MP4/WebM/MOV video selection; the Camera video picker uses the same path. Videos up to 300 MB may be compressed locally with canvas/MediaRecorder before upload. The final R2 attachment cap **stays 50 MB**, and unsupported/ineffective compression keeps the original only if it fits. The UI shows progress and a fallback notice. Photos can be batched; videos are selected individually.
- **Risks/verification:** browser compatibility, audio retention, conversion speed, device memory and media quality need real-device verification, especially Safari iOS/PWA. Real-time compression currently supports clips up to 3 minutes; longer ones retain the original if small enough. No backend, database or R2 limit changes.

## [0.1.0-beta.13] — 2026-11-08

- **Responsive onboarding:** the guide measures its own height, chooses a position above or below mobile navigation highlights based on available viewport space, and scrolls internally when the screen is short. Desktop keeps the side placement.
- **Dark by default:** users without a saved theme now start in Dark; saved Light/Dark preferences are respected and can be changed at any time.
- **Scope and validation:** frontend and bilingual UI Kit only; no API or database migration. Validate Communities, Messages and Email steps on iOS/Android PWA, narrow viewports, rotation, PT/EN and both themes.

## [0.1.0-beta.12] — 2026-11-07

- **Outlook message loading:** message detail, mark-as-read and reply now use short authenticated POST endpoints with validated opaque message IDs in JSON bodies, preventing HTTP 414 failures caused by long URL paths.
- **Unified inbox:** a new All accounts selector combines connected Gmail, Outlook and manual IMAP mailboxes with date ordering, source-email labels, per-mailbox pagination and individual account filters. Composing from All accounts requires selecting the sender.
- **Bulk read and move:** selected messages can be marked read across multiple accounts in addition to moving to Spam/Trash, with per-account requests, partial-failure reporting and updated unread indicators. The account identity is part of each selection key to avoid collisions.
- **Compatibility and security:** existing path-ID endpoints remain for older clients; new routes preserve account ownership, same-origin checks, message validation and encrypted tokens. No database migrations or new permissions.
- **Validation:** run API/web typechecks and builds, then test opening long-ID Outlook messages, marking read and replying in an updated PWA after deployment. The specific production 414 origin has not yet been verified.

## [0.1.0-beta.11] — 2026-11-06

- **No duplicate GIF previews in direct messages:** recognized GIPHY messages render their animated GIF in the private chat but do not mount the external `LinkPreview` card or request its metadata. Ordinary URLs retain link previews.
- **Scope:** web-only rendering guard; no API, database, storage, SSE or migration changes. Test GIPHY messages and ordinary links on mobile/desktop in Light/Dark themes.

## [0.1.0-beta.10] — 2026-11-06

- **Direct-message bubble sizing:** each message reserves a 36px ellipsis/options button and 6px row gap, even while optimistic/pending, preventing horizontal overflow and width shifts when the menu appears after sending.
- **Unified reply appearance:** direct messages now use the same compact right-turn arrow, one-line **author: excerpt** reference, truncation and click-to-original as community channels, including the one-line dismissible composer preview.
- **Legacy quote support:** older text-embedded replies use the same concise visual as a non-interactive reference, since they have no stored original-message ID.
- **Scope/tests:** frontend presentation and release documentation only; no API, database, message storage, or SSE changes. Validate narrow screens, long texts/attachments, optimistic sends, both themes, and jump-to-original on devices.

## [0.1.0-beta.9] — 2026-11-06

- **Channel reply arrow:** the reply reference and composer now use an explicit right-turn arrow, keeping the original author's name and ellipsized preview in one compact line (including in the composer), with click-to-jump to the complete original. No expanded multi-line quote or Read more control.
- **Private chats restored:** direct-message replies again use the earlier inset quote card and composer preview, with their Light/Dark contrast preserved independently from channel styling.
- **No channel grouping:** every community text-channel message displays its author's avatar, display name, handle and timestamp, even for consecutive messages by the same person.
- **Scope:** frontend-only. No changes to API, schema, database, permissions, SSE or message data. Check responsive channels and private conversations on mobile/desktop in both themes.

## [0.1.0-beta.8] — 2026-11-06

- **Inline reply references:** cited author and original message excerpt now start on the same line (for example, **Sandra: looks good**) in both community channels and direct messages, instead of rendering on separate rows.
- **Composer previews:** the reply author and source excerpt also appear inline, with the existing cancel button and expandable preview.
- **Long replies remain readable:** line clamping now applies to the combined author-and-text reference (up to four lines in messages and three lines in the composer), retaining **Read more / Show less** for the complete text and click-to-jump for the original.
- **Author names:** when the original community message is already loaded, prefer its display name; use the stored handle otherwise. Global semantic CSS retains mobile sizing and light/dark contrast. Frontend-only, no API or database migration.

## [0.1.0-beta.7] — 2026-11-06

- **Reply reading order:** in community channels, the new-message author/header now appears **before** the cited reference and the reply content. Direct-message replies keep the same source-then-response order inside their bubble.
- **Quoted message previews:** removed the hard 180-character cutoff. The original text can occupy up to **four lines** in message replies or **three lines** above the composer, with a **Read more / Show less** action to inspect the complete original message without losing the jump-to-original link.
- **Mobile layout:** reply bubbles gain enough minimum width for the quote, avoiding extremely narrow snippets; expanded previews respect screen width without horizontal scroll. Older text-quote replies remain readable.
- **Theming and navigation:** use shared global Light/Dark semantic styles and preserve existing reply IDs, optimistic states, and click-to-jump. Frontend-only; no backend or database changes.

## [0.1.0-beta.6] — 2026-11-06

- **Discord-style reply presentation:** both community channels and private chats now show a single compact reference line with a curved connector, the original author's name and a truncated message preview, rather than an inset quote card.
- **Position:** channel reply references appear above the message author's heading/content, while private chats keep the reference immediately before their message body. Both remain linked to the existing jump-to-original behavior.
- **Composer:** shared one-line reply preview above the input, with a cancel action, responsive truncation, and sensible previews for GIFs, deleted messages and attachments.
- **Styling:** one shared React component and global semantic CSS styles for Light/Dark contrast, keyboard focus and mobile widths. Legacy text-quote replies remain readable. No API or database migrations.

## [0.1.0-beta.5] — 2026-11-06

- **Notification center tabs:** the same responsive page now has **All, Messages, Mentions, Email, Invites, Contacts** tabs with keyboard navigation and tab-specific unread counters. All collects the categories without hiding the original activity history.
- **Messages:** direct-message unread threads and unread community channels show real data and open their respective conversations.
- **Mentions:** server-verified `@handles` are saved into a new durable inbox, even when browser push is disabled. Member access, protected/restricted channels, bans and blocks are checked before recording and reading. Each mention opens its channel.
- **Email:** newly detected messages are persisted with mailbox ownership and sender/subject information, with direct links to the existing email reader. All linked mailboxes also provide an unread-total shortcut. A first mailbox scan remains silent; prior historical emails are not backfilled as new alerts.
- **Actions:** individual persistent notifications can be read/dismissed, and the All tab can mark activity and newly tracked events as read. Disconnecting a mailbox or deleting a user cascades corresponding inbox records.
- **Database:** additive migration `0042_notification_inbox_events`; apply before deploying API/Worker. Integration tests cover per-user isolation, read/delete, cross-origin defense, sender attribution and mailbox disconnection. No bulk email/content migration.

## [0.1.0-beta.4] — 2026-11-06

- **Desktop notifications:** the daily push opt-in prompt has priority over the PWA installation offer in desktop browsers. Before this change, the install banner appeared earlier and cancelled the push reminder.
- **No overlapping requests:** the desktop install prompt may appear in a later visit, not immediately after the user has been offered notifications in the current session.
- **Browser permissions:** the native notification permission request is still triggered only by clicking **Enable notifications**; users with denied permissions see guidance instead of repeated native permission dialogs.
- **Mobile behavior preserved:** iOS still requires the Home Screen PWA for Web Push; mobile install and notification prompts retain their previous scheduling and per-account, per-day limits. The manual device control remains under Notifications → Settings.

## [0.1.0-beta.3] — 2026-11-06

- **Outlook OAuth restored:** new Outlook.com, Hotmail and Microsoft 365 mailbox connections can use Microsoft Entra and Graph again with PKCE, one-use state, refreshed credentials and encrypted token storage. Existing connections are preserved.
- **Email UI:** Outlook returns as an option beside Gmail and Manual server, disabled only until Microsoft credentials are configured in Render; Gmail and IMAP/SMTP remain available.
- **Diagnostics:** OAuth callback includes only the safe public provider label (never code, tokens or state), with provider-specific Microsoft authorization and permission guidance.
- **Setup:** register an Entra Web app for organizational and personal accounts with callback `https://uorqui.app/api/v1/mail/oauth/outlook/callback`; delegated `User.Read`, `Mail.ReadWrite`, `Mail.Send`, `offline_access`; set `MAIL_MICROSOFT_CLIENT_ID` and `MAIL_MICROSOFT_CLIENT_SECRET` **in Render only** while preserving `MAIL_TOKEN_KEY`.
- **Tests:** Microsoft consent, scopes, PKCE, callback isolation/replay/secret protection and fail-closed behavior without credentials. No database migration.

## [0.1.0-beta.2] — 2026-11-06

- **Channels:** removed Edit from headers. Channel names, pinned descriptions/rules, access and passwords are managed in **Moderation → Channels**.
- **Pinned descriptions:** optional texts up to 4,000 characters persist below the channel header, with **Read more / Show less** for long content in text, voice and meeting channels.
- **Default names:** new rooms suggest editable numbers per type (**Sala de texto 1**, **Sala de voz 1**, **Sala de reunião 1**) while the database uniqueness constraint remains authoritative.
- **Invitations:** removed standalone community invitations/sharing. One channel-specific link joins the community and navigates to the exact channel, and may be copied or sent via Uorqui DM. Meeting and channel invitations now use the same dialog and link.
- **Discover:** replaced the community-rail magnifying glass with a compass and **Discover** label, keeping access to the public-community directory.
- **Security:** links never bypass restricted-channel permissions, passwords or meeting approval. Existing temporary bearer invite tokens are reused, or generated by admins when missing.
- **Migration:** additive `0039_channel_descriptions` adds the nullable `community_channels.description` column without deleting data. Apply the database migration before deploying the new API.
- **Explicit invite consent:** after signup/sign-in, show the community name and **Join community / Not now**. Signing in or registering never redeems an invitation automatically.
- **Channel messages:** optimistic replies referencing original messages (including attachments), `@username` suggestions and highlighted links, a list of people who reacted to each emoji, and mention-specific push text. Access permissions still apply.
- **GIFs:** shared picker for channels and 1:1 messages, animated message display, and preserved drafts. Optional GIPHY trending, search and pagination when `VITE_GIPHY_API_KEY` is supplied at web build time; without it, the limited built-in catalog remains.
- **Account deletion:** password and exact `EXCLUIR` confirmation in Profile; erase personal data, sessions and messages from the active database, transfer shared community ownership, and queue durable R2 deletion via the Worker cron. Shared DM histories will be removed for both participants. Provider backups follow their retention policies.
- **Additional migrations:** `0040_community_message_replies`, `0041_account_media_cleanup`. Apply both before API deployment. Integration tests cover account deletion and reply/reactor flows. Test real-environment R2 cleanup before making irreversible account deletion available to users.
- **Testing:** API integration coverage for description persistence, role checks, size limits and clearing. Run web/API CI and manually verify invite acceptance with new accounts, expired links and installed PWAs.

## [0.1.0-beta.1] — 2026-11-06

**Official baseline for the technical beta.** This consolidates the current React UI, CSS tokens, Fastify API and documentation on a single GitHub version. Automated checks and deployment do not certify every mobile/browser workflow.

### Consolidated implementation (November 4–6)

- **Workspace UI:** compact responsive Messages/Contacts/Communities/Email layout, corrected dark/light reply contrast and global surface tokens. The UI Kit now documents the **actual** signed-in grayscale Sprintrix palette, not obsolete purple/blue mockups. One canonical global dark/light token pair replaces duplicate declarations.
- **Direct messages:** SSE delivery and read timestamps, optimistic text/replies, attachments, paginated all-history media/files gallery, one shared pinned message per conversation, media caching, responsive load placeholders and secure notification badges.
- **Communities:** channels, access permissions, visible in-place delete confirmations, voice/video meetings, mobile-aware chat and private in-memory lazy media caching.
- **Email:** Gmail OAuth and manual IMAP/SMTP, inbox/sent/spam/trash, read/reply/move operations, private HTML viewer with native external links and skeleton held until content/image/layout readiness (with a failsafe for stalled third-party images).
- **PWA/notifications:** configurable activity, community, DM and mail push categories, native unread badge where supported, and secure service-worker handling.
- **Code consolidation:** duplicate frontend JSON transports extracted into `apps/web/src/lib/apiClient.ts`, preserving each module's existing errors; the Fastify exact-match write-origin guard shared in `apps/api/src/request-origin.ts`. **No API route, authentication, or schema changes in this consolidation.**
- **Version governance:** `Version policy` checks every future PR for a greater SemVer version with synchronized root/API/web manifests and bilingual release notes. `Publish tagged beta releases` publishes immutable `v...` GitHub tags/releases on `main`, subject to repository permissions.

### November 2–3 product evolution included in the beta

The following work preceded the formal November 6 baseline and is included in this beta.

### Updated product and communities
- Removed the redundant **Explore communities** rail and public search/list from Communities. That area now focuses on joined groups, pending invitations and creation; public discovery stays exclusively under **Discover**.
- Chat channel-invitation links and link previews now open the destination through **in-app navigation**, without creating a new tab or reloading. Token-based invitations use the existing in-app join flow; channel invitation pushes also open their destination directly.
- **Invite to channel** now lists only other members of the selected community, omits blocked users and respects profile visibility; invitations use direct channel links instead of creating general community invite links.
- Migration `0034_channel_names_per_kind` applied to production Neon on 3 Nov 2026, with the per-community, per-kind name uniqueness index verified. Existing backups preserved; account limits prevented a fresh snapshot/branch.
- Invite push goes to recipients only: channel invitations use the existing direct-message push with invite-specific body, and community join invitations notify the invitee alone.
- Channel headers now offer **Invite**: select a friend and send a direct message containing the direct link to a text, voice or meeting channel. Reusable community invitation links are used when available; channel passwords and permissions still apply.
- **Discover** displays actor-aware summaries for GIFs, photos, video, audio, files, links, emojis, regular messages and reactions without displaying raw GIF URLs or technical filenames.
- Channels of different types may **share the same name**, while name uniqueness remains enforced per community and type. Versioned migration `0034_channel_names_per_kind` replaces the index safely and adds a reaction recency index, both applied to production.
- Direct conversation rows now have **subtle inset dividers** between items, independent of the voice/video and text-panel separator.
- Notifications now include an **X** for per-item persistent deletion, updating the list and unread badge without cancelling friendship or join requests. In voice/meeting rooms a distinct divider separates audio/video and text when both are open (vertical on desktop, horizontal on phones); unintended DM list separators were removed.
- Community/meeting join-request notifications now identify the community (and meeting when available) in-app and in push. Moderation member identities have a larger profile-opening target and the public profile overlays the dialog. Community home participant names remain plain text; profile links stay within channels and moderation.
- Desktop conversation rows now use clearer continuous separators between items.
- **Communities** is now the default landing screen and first navigation tab; the logo returns to Communities and onboarding starts there. The app restores the most recently visited community only if the account remains a member, and offers discovery for newcomers.
- Community message authors and participants (including voice and moderation) link to their public profiles; the floating meeting player shows self video and the active speaker's video/avatar with speaking feedback.
- Subtle desktop conversation-list dividers; aligned 48 px desktop voice/meeting controls and chat composer actions, while preserving compact mobile controls.
- Main desktop sidebar navigation now has slightly larger labels and icons with taller rows; mobile conversation rows provide tactile pressed-state feedback when opening chats.
- Community moderation dialog organized into tabs: **Members** (including restricted-channel access), **Bans**, **Channels**, **Settings**, and **Delete** (owner-only), with mobile-friendly navigation.
- Community moderation now opens in a **responsive dialog**: full-screen on phones and centered on desktop, with managed focus, internal scrolling and no closing during pending operations.
- Replaced the old global posts/feed and immersive video browsing with **Discover** (community recommendations, search and authorized live activity); the feed retirement and recovery snapshots are documented separately.
- Added meeting channels with audio/video, invite links/DM invitations, per-room admission approval, screen sharing, active-speaker camera highlighting and fullscreen with own-camera picture-in-picture.
- Voice rooms and meetings now start with their text-chat panel **collapsed**; members can expand it without ending the call.
- Community join approvals deliver account-targeted SSE events and update the applicant's memberships without a page reload.
- Owners/admins edit channel names, passwords and **open/closed access mode** from the channel header; channel deletion stays in moderation.
- **Per-member closed-channel grants** under Moderation → Members. API filters content, Discover, push, media, presence and WebRTC; revocation ends ongoing calls. Versioned migration `0033_restricted_channel_members` requires application and verification on the target database before activation.

### Maintenance
- Translation audit removed 38 unused former feed/demo entries; active registration copy and English translation now describe Discover and communities.
- Revised PT/EN Terms and Privacy Notice for the current app; **new registrations** acknowledge version `2026-11-03`. Historical account acceptances remain untouched, and the unchanged Cookie Policy retains `2026-11-01`. Existing users are not forced to re-consent.
- Removed unreachable global-feed post-sharing controls from the DM sharing dialog and replaced broken historical post navigation with a retired-content notice.
- Removed unused shadcn Sheet/Tabs source components; retained versioned database migrations and recovery media.
- Reconciled bilingual product/architecture/meeting/UI documentation and recorded the [November 3 code audit](docs/en/maintenance-audit.md).

**Pending:** multi-device meeting and screen-sharing tests, iOS/Android installed-PWA checks, push and email E2E, and independently confirmed production deployment.

### Initial implementation scope (historical preview notes)

**First technical beta for controlled testing.** This describes implemented code and automated checks, **not** certification of all browser/device flows.

### Included

- New open-source social application with React/TypeScript, a light/dark UIKit-inspired interface and a consistent Beta badge beside the header logo.
- Email/password authentication using Better Auth, profiles, privacy and account blocking; public registration protected by Turnstile and email configuration.
- Direct 1:1 messaging with persistence, attachments, replies, reactions, status tracking, SSE event delivery and Web Push support.
- Community discovery replaces the retired public feed; legacy feed routes and tables were removed as part of the beta evolution.
- Communities with invitations, roles, text channels, moderation, WebRTC voice sessions and a minimizable ongoing call.
- Cloudflare Worker frontend and R2 media storage; Render Fastify backend; Neon PostgreSQL; automated API/UI/integration tests.
- Initial custom-domain cutover preparation, origin allowlist and service-worker replacement path for previously installed PWAs.

### Not yet validated / known limitations

- Real user email verification, delivery and recovery **must** be tested end to end.
- PWA update, push and app-icon behavior on installed iOS/Android clients are **not** universally guaranteed.
- Voice connections on distinct networks may require TURN; iOS background suspension affects real-time audio.
- On 2026-11-01, Cloudflare confirmed `uorqui.app` enabled on production Worker `main`. Installed-PWA caches, device-specific routing and recovery flows still require independent checks.
- This beta does **not** migrate old Uorqui Chat accounts, messages, push subscriptions or customer data.
- Public growth still requires monitoring, backups/restore exercises, accessibility and security testing, moderation operations and operational limits.

### Deployment and rollback

Follow the [domain migration runbook](docs/pt-BR/migracao-dominio-uorqui-app.md). Build with `npm run build` and use the GitHub Actions checks before deployment. No credentials or data from the older enterprise messenger are part of this release.

> The version bump and this changelog are **not** a GitHub Releases prerelease/tag by themselves. A GitHub Release can be published once a tested commit is selected.
