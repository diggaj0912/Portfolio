# Content inventory

Every fact on the site, where it came from, and what still needs you.
Edit content in [`src/config/profile.ts`](src/config/profile.ts). Lines that need attention are tagged `TODO(confirm)` or `TODO(missing)`.

**Sources checked:** `Downloads/Resume.pdf` (Oct 2026), public GitHub profile and repositories of `diggaj0912`, the local Driftsman website project, and photos on the Desktop and in Documents. (`Jake_s_Resume` is the LaTeX template sample, not yours, so it was ignored.)

---

## ✅ Verified (resume or GitHub)

| Fact | Source |
|---|---|
| Forward Deployed Engineer, Snorkel AI, Feb 2026 to present, remote (SF) | Resume, GitHub "company" field |
| Full Stack Developer Intern, nQ-Swap, Nov 2025 to Feb 2026, remote (Nigeria) | Resume |
| Full Stack Developer, Freelance, Jan 2025 to present | Resume |
| Full Stack Developer Intern, DRDO, Jul 2024 to Dec 2024, Delhi | Resume |
| B.Tech in Artificial Intelligence, Gurugram University, CGPA 8.2/10 | Resume |
| ComplianceIQ: stack, features, 18-hour build, Team Tri Logic | Resume + repo README |
| Dental age-estimation research under Dr. Mukesh Kumar, Sep 2025 to present | Resume |
| NyayaGPT, VedaAI, UpToHack (NexStart AI Platform), Indian Market Scanner, Keploy tutorials | GitHub repos + live deployments (all return HTTP 200) |
| UpToHack modules: events, ATS resume, AI interviewer, judging; certificates (`App` repo); WhatsApp campaigns (`bulk-messenger`) | Source-tree inspection |
| Skills (languages, frameworks, DBs, cloud, AI/LLM APIs) | Resume "Technical Skills" |
| Certifications: Google Cloud Professional Cloud Architect; Python in Data Science | Resume |
| National-level hackathon winner | Resume |
| ASI:One Community Lead (Gurugram); Google & Microsoft Learn Student Ambassador; PR Specialist, GDG on Campus | Resume |
| Founder of DevStorm; core team at Builder's Space, Agent Run, Google Cloud Arcade | GitHub profile README |
| Location: Gurugram | GitHub profile |
| LinkedIn, GitHub and email links | Resume |

## ⚠️ From your brief, needs confirmation

| Item | Shown on site as | Note |
|---|---|---|
| Hackathon name **CodeSangam 2024** | "National Hackathon Winner, CodeSangam 2024" | Resume says only "National-level Hackathon Winner". Add the placement if it was 1st. |
| **20+** hackathons mentored, **10+** judged | Counters in Impact | |
| Driftsman: **30+ companies** purchased | Experience, project card and hero bar | Also missing: founding date and website URL. |
| Event participant counts (Techstasy 2.0 ~500, etc.) | "Organised & supported" bars | Your exact role per event is also needed. |
| GDG role | **PR Specialist** (from resume) | Brief says "PR Head / Vice President". Use whichever LinkedIn shows. |
| Google Cloud Arcade **Facilitator**, Builder Space **Community Manager**, Byte Brigade / Dezhub **Core Team** | Community grid | Not in resume. |
| nQ-Swap DevRel scope + **Vue.js** | Not shown | Resume lists React/JS/Node only. Add if accurate. |
| Snorkel title "Developer Advocate" | Not shown; resume title used | Keep the site and LinkedIn consistent. |
| Ecosystems: Salesforce Agentforce, Chainlink, MetaMask, GitHub Copilot, ThoughtWorks | Names only, no role claimed | Add your `role` for each to show it. |
| Event photos (Nagarro, Sep 2026) | "Developer community event at Nagarro" | Add the event name and your role. |
| Education years **2020 to 2024** | Education card | Resume says 2020 to 2024; GitHub README says "3rd-year student". Reconcile these. |
| Hero portrait (`OneDrive/Documents/IMG_2080.jpg`) | Hero, About, OG image | Chosen as the only high-resolution solo portrait. Confirm it's the photo you want. |

## ❌ Missing (hidden until filled)

- **X / Twitter URL** (`socials.x`). The icon appears automatically once set.
- **VoxAI** and **Climbly AI**: no repo or docs found. Entries exist with `hidden: true`.
- **AI phishing detector**: no implementation found, so omitted.
- **ComplianceIQ live URL**, **Driftsman website / Instagram**.
- **Certification credential URLs** and the issuer of "Python in Data Science".
- **Project screenshots**: generated covers are used meanwhile (set `image` on a project).
- **Professional email domain**: currently your Gmail.
- **Contact form endpoint** (optional): leave blank to keep the email-app hand-off.

## Privacy note

`public/resume.pdf` is your full resume **including your phone number**. Replace it with a version without the phone number if you don't want it public.
