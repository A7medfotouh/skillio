# Skillio: AI Context File

**Read this first.** This file is the single source of truth for the Skillio project. Paste it at the start of every AI chat (or keep it in the repo as `docs/Skillio_AI_Context_File.md`) before asking for code. If this file and an older document disagree, this file wins. The product name is **Skillio** everywhere in code and docs (older documents say CsPath).

---

## 1. Project summary and team

Skillio is a web platform for Computer Science students in Egypt. The student signs up in two steps. Step 1 creates the account with first name, last name, email, password, confirm password, and a code sent to the email. Step 2 chooses a track. A student who knows their track picks it from the list. A student who doesn't takes a short assessment, once, and gets the single closest track.

Each track has one complete roadmap, the same for every student, which anyone can read at their own pace. It is read-only, with curated learning resources on its steps (semester 2). After sign-up, the student can optionally complete their profile: year, faculty, university, photo, bio, LinkedIn and GitHub links, and skills. A student who wants another track changes it from the profile, without retaking the assessment.

Students can create groups (study groups or team-mate groups for a project). The group's admin invites students, accepts join requests, and removes members. Each group has a chat where members can send text, images, and files. A student can report another student, a group, or a message. An AI assistant answers questions about tracks and roadmaps (semester 2).

The interface is Arabic only (RTL), written in Egyptian student slang. Code decides the assessment result. The AI only explains and chats, and the core flow works when the AI service is down.

**Team:** 10 students: 2 frontend, 3 backend (.NET), 2 AI, 2 UI/UX, 1 DevOps. Many are still learning, so clear code is better than clever code.
**Duration:** the whole academic year (semester 1 and semester 2).
**Constraint:** everything must be free (free tools, free tiers).

---

## 2. Scope

### Semester 1
- Register with first name, last name, email, password, and confirm password. Verify the email with a 6-digit code. Log in. Forgot password with a code.
- Sign-up in two steps: account, then track (pick from the list or take the assessment once).
- Profile with optional fields: year, faculty, university, photo, bio, LinkedIn, GitHub, and skills. Change the main track from the profile.
- A "كمّل بروفايلك" card on the home page until the student dismisses it.
- Browse all tracks and open a track's details with its read-only roadmap.
- Groups: create (type Study or Project), list with a type filter, join requests, invitations, and removing members.
- Group chat with images and files (SignalR).
- Reports (user, group, message) and a basic admin list: users (block and unblock) and reports.
- Arabic-only RTL interface.
- Catalog content (tracks, roadmaps, skills, assessment questions and weights) loaded by a seed script.

### Semester 2
- AI assistant that answers questions about tracks and roadmaps.
- Curated learning resources on roadmap steps.
- Full admin panel: tracks, roadmaps, skills, questions, resources, users.
- Project ideas.
- Link between skills and tracks.
- Streak and gamification.

### Optional, only if there is time
- Rate limiting, Google login, CV upload.

### Out of scope (do not build, do not suggest)
- Lost Student Mode.
- Skill gap analysis, skill levels, priorities, and "locked" steps.
- Personalized roadmaps and student progress tracking on roadmaps.
- Date of birth and programming level.
- A privacy settings page (optional items are simply left empty or deleted).
- Retaking the assessment.
- English interface or a language switch.
- Mobile app, instructor accounts, university course integration, push notifications, email notifications other than codes, verified skill checks, full deadline manager.
- Editing or deleting chat messages, and one-to-one private messages (chat exists only inside groups).

---

## 3. Tech stack and structure

| Area | Choice |
|---|---|
| Backend | ASP.NET Core Web API (.NET 10), three layers: Api, Services, Data |
| Auth | ASP.NET Identity and JWT with a role claim (Student or Admin). Email codes for verification and password reset (no Google login) |
| Database | SQL Server, EF Core Code First, migrations |
| Real-time | SignalR, one hub for the group chat (`/hubs/groups`) |
| Email | MailKit with a free SMTP provider (Brevo free plan, 300 emails a day, or Gmail with an app password). In development, the code is printed in the console |
| Files | Profile photos: public images folder. Chat images and files: private folder, served only to members of that group through an authorized endpoint. Images .jpg or .png, other files .pdf, .docx, .pptx, or .zip. Profile photo up to 2 MB, chat files up to 10 MB. Files are renamed to random ids |
| Frontend | React, TypeScript, Vite, React Router. Plain CSS (Cairo font, logical properties for RTL). The browser's `fetch`. `@microsoft/signalr` for the chat only. All text in one file |
| AI Service (semester 2) | Python and FastAPI, separate from the backend and called only by the backend. One free-tier LLM provider behind an interface |
| Tests | xUnit against a real SQL Server test database, not EF InMemory |
| DevOps | Docker Compose and GitHub Actions |
| API docs | Swagger |
| Hosting | Code on GitHub. The demo runs on one laptop with Docker Compose (uploads on a Docker volume). GitHub can't run the backend or store uploads made while the app runs |

```text
Skillio.sln
├── Skillio.Data/       entities, enums, AppDbContext, configurations, migrations, seed data
├── Skillio.Services/   one service per module, Scoring/ (assessment scoring), DTOs
├── Skillio.Api/        controllers, SignalR hub, middleware, Program.cs
├── Skillio.Tests/      service and scoring tests
├── ai-service/         Python FastAPI project (semester 2)
└── client/             React and TypeScript app
```

References go one way: Api, then Services, then Data. `Scoring/` is pure code: no database, no HTTP.

---

## 4. Instructions for the AI and coding conventions

### Instructions for the AI assistant
You are helping a team of 10 students build the Skillio graduation project over one academic year. Follow these rules in every answer:

1. **Stay inside the scope in Section 2.** If a request needs something out of scope, say so in one line and offer the simplest in-scope alternative. Never add features nobody asked for.
2. **Keep it simple.** Use only the stack in Section 3. Do not introduce Clean Architecture, CQRS, MediatR, AutoMapper, the Repository or Unit of Work pattern, Redis, background jobs, microservices, or any new package unless the user explicitly asks.
3. **Use the exact names in this file** for entities, properties, enums, services, routes, and folders. Do not rename or invent tables or columns. If something is truly missing, say what you would add and why before adding it.
4. **Give complete, runnable code** for the part requested, with the file path at the top (for example `Skillio.Services/Groups/GroupService.cs`). No "rest of the code" placeholders.
5. **Respect the layers:** Controller, then Service, then `AppDbContext`. Controllers never use `AppDbContext`. Business rules live in services.
6. **Every method that changes data checks ownership and status first**, and throws `BusinessException("clear message")` when a rule is broken.
7. **Explain briefly.** After the code, add 2 to 5 bullets: what it does, which files changed, and how to test it (a Swagger request or a unit test).
8. **Ask one short question** only if the request is truly unclear. Otherwise make the most reasonable choice consistent with this file and say what you chose.
9. **Frontend:** React and TypeScript, Arabic RTL, plain CSS with logical properties, and the browser's `fetch`. Keep all user-facing text in `client/src/content/ar.ts` and copy the Arabic exactly from the designs. Do not rewrite or translate the Egyptian slang.
10. **Privacy:** other students see a student's first and last name, main track, and whatever optional items the student filled in: year, faculty, university, photo, bio, skills, and LinkedIn and GitHub links. Never show or return the email to other students. Never send personal data (name, email, university) to the AI service.
11. **Language:** the interface is Arabic only. Code, comments, and API names are in English. `BusinessException` messages are written in Egyptian Arabic, because the UI shows them unchanged.

### Coding conventions
- One class per file, one folder per module, with the same module names in backend and frontend.
- Every service has an interface (`IGroupService` and `GroupService`), registered with `AddScoped` in `Program.cs`.
- Services receive the current user id from the controller: `User.FindFirstValue(ClaimTypes.NameIdentifier)`.
- A broken rule throws `BusinessException`. The error middleware returns 400 `{ "message": "..." }`, and any other exception returns 500 with a generic message (details only in the log).
- Return DTOs, never entities. Names: `CreateXDto` (input), `XDetailsDto` (output), `XListItemDto` (list row).
- Use `DateTime.UtcNow` and store all dates in UTC. Use async everywhere.
- Lists are paged: `page` (starting at 1) and `pageSize` (default 10), returned as `PagedResult<T>`.
- Delete behaviour is `Restrict` on every foreign key to `Users`, because SQL Server doesn't allow multiple cascade paths.
- Catalog items (tracks, skills, questions, resources) are deactivated with `IsActive`, never deleted.
- Email codes are stored hashed, never as plain text.
- Validate input with data annotations. Keep secrets in user-secrets or environment variables, never in Git.
- Only one team member, the database owner, adds migrations.
- Every method that changes data gets one happy-path test and one broken-rule test.

---

## 5. Data model

Primary keys are `int` identity, except `User.Id`, which is a `string`. `?` means optional. Semester 1 has 21 tables (including the Identity user table). Semester 2 adds 5.

### 5.1 Users, tracks, roadmap (semester 1)

| Entity | Fields | Notes |
|---|---|---|
| User (Identity) | Id, FirstName, LastName, Email, EmailConfirmed, Role (Student or Admin), IsBlocked, CreatedAt | Email is unique |
| EmailCode | Id, UserId (FK), Purpose (VerifyEmail or ResetPassword), CodeHash, ExpiresAt, FailedAttempts, CreatedAt | One table for verification and password reset |
| StudentProfile | UserId (PK, FK), AcademicYear? (1 to 4), Faculty?, University?, Bio? (300), PhotoPath?, LinkedInUrl?, GitHubUrl?, MainTrackId? (FK), UpdatedAt | A profile can't exist without its user. All optional items are public |
| Track | Id, Name, ShortDescription, Description, IconKey, SortOrder, IsActive | Name is unique. Tracks are added one at a time |
| Skill | Id, Name, Category?, IsActive | Name is unique. A standalone list. Category is free text |
| StudentSkill | UserId, SkillId (composite PK) | No level. Skills show on the profile |
| RoadmapPhase | Id, TrackId (FK), PhaseNo, Name | Unique on (TrackId, PhaseNo) |
| RoadmapStep | Id, PhaseId (FK), OrderNo, Title, Description, Difficulty (Easy, Medium, Hard) | Unique on (PhaseId, OrderNo) |

There is no per-student roadmap table. A track's roadmap is its phases and steps, shared by everyone and read-only.

### 5.2 Assessment (semester 1)

| Entity | Fields | Notes |
|---|---|---|
| AssessmentQuestion | Id, Text, OrderNo, IsActive | One question per screen, in `OrderNo` order. Single choice only. The number of questions is not fixed |
| QuestionOption | Id, QuestionId (FK), Text, OrderNo, IsActive | Unique on (QuestionId, OrderNo) |
| OptionTrackWeight | OptionId (FK), TrackId (FK), Weight | Composite PK. How strongly an option points to a track |
| AssessmentAttempt | Id, UserId (FK, unique), Status (InProgress or Completed), StartedAt, CompletedAt?, RecommendedTrackId? (FK), Score?, Reason?, ReasonSource? (Template or AI) | One attempt per student, no retakes. A student who picks a track directly has none |
| AttemptAnswer | Id, AttemptId (FK), QuestionId (FK), OptionId (FK) | Unique on (AttemptId, QuestionId) |

### 5.3 Groups and chat (semester 1)

| Entity | Fields | Notes |
|---|---|---|
| Group | Id, OwnerId (FK to User), Type (Study or Project), Name, Description, TrackId? (FK), MaxMembers, Status (Open or Closed), CreatedAt | A study group allows up to 20 members, a project group up to 6. The owner is shown as "الأدمن" |
| GroupSkill | GroupId (FK), SkillId (FK) | Composite PK. Skills a group needs, mainly for project groups |
| GroupMember | GroupId (FK), UserId (FK), Role (Owner or Member), JoinedAt | Composite PK |
| GroupJoinRequest | Id, GroupId (FK), UserId (FK), Status (Pending, Accepted, Rejected), CreatedAt, DecidedAt? | Unique on (GroupId, UserId) |
| GroupInvitation | Id, GroupId (FK), InvitedUserId (FK), InvitedById (FK), Status (Pending, Accepted, Declined), CreatedAt, DecidedAt? | The admin invites a student |
| GroupMessage | Id, GroupId (FK), SenderId (FK), Text?, SentAt | Text is empty when the message has only attachments |
| MessageAttachment | Id, MessageId (FK), Kind (Image or File), FilePath, OriginalName, ContentType, SizeBytes | A message can have several attachments |
| Report | Id, ReporterId (FK), TargetType (User, Group, Message), TargetId, Reason, Status (New or Reviewed), CreatedAt | No foreign key on `TargetId` |

### 5.4 Semester 2

| Entity | Fields | Notes |
|---|---|---|
| Resource | Id, StepId (FK to RoadmapStep), Title, Url, Type (Video, Article, Course), Language (Arabic or English), IsActive, CreatedAt | At most 3 shown per step. Never invent links |
| AiMessage | Id, UserId (FK), Role (Student or Assistant), Text, CreatedAt | The AI assistant's history. Not the group chat |
| AiMessageResource | MessageId (FK), ResourceId (FK) | Composite PK |
| ProjectTemplate | Id, TrackId (FK), Title, Description, Difficulty, Technologies, Features, LearningOutcomes, IsActive | Admin-written project ideas |
| ProjectTemplateSkill | TemplateId (FK), SkillId (FK) | Composite PK |

Not modeled yet: the link between skills and tracks, and streak and gamification. Design them when semester 2 starts.

---

## 6. Statuses and business rules

### Statuses

| Entity | Status | Changes |
|---|---|---|
| AssessmentAttempt | InProgress, Completed | InProgress to Completed when the student submits |
| Group | Open, Closed | The admin opens or closes it. A group is also full when members reach `MaxMembers` |
| GroupJoinRequest | Pending, Accepted, Rejected | By the group's admin |
| GroupInvitation | Pending, Accepted, Declined | By the invited student |
| Report | New, Reviewed | New to Reviewed, by an admin |

### Assessment scoring
- A track's score is the sum of the weights of the student's chosen options for that track, divided by the largest sum possible for that track, times 100.
- The student sees **only the closest track**: the one with the highest score. Ties go to the lower `SortOrder`.
- If every score is 0, the result says "no clear direction" and sends the student to pick a track from the list.
- The recommended track, its score, and its reason are saved on the attempt when it is submitted. The reason is template text in semester 1 and AI-written in semester 2. The AI never changes the choice.
- A new track gets no recommendations until weights for it are added to the options.
- The student takes the assessment once, during sign-up. A student can leave and resume the attempt.

### Accounts and sign-up
- Email is unique. Registering creates an account with `EmailConfirmed = false` and sends a 6-digit code. The code expires after 10 minutes, and after 5 wrong tries a new code is required. A new code can be requested after 60 seconds, with at most 5 codes per hour for the same email.
- If an unverified account exists for an email, registering again with that email replaces it.
- An unverified user can't log in. A blocked user can't log in, and the API rejects requests from a user blocked after their token was issued.
- Forgot password works with a code too: email, then code, then a new password.
- Password confirmation is checked on the client and on the server.
- Required at registration: first name, last name, email, password. Everything else is optional.

### Profile
- Bio is limited to 300 characters. LinkedIn and GitHub links must point to linkedin.com and github.com.
- Profile photos accept .jpg or .png only, up to 2 MB. Without a photo, the UI shows the first letter of the name.
- A student adds each skill once. Skills have no levels.
- The student changes their main track from the profile with `PUT profile/track`, without the assessment.
- The home page shows a "كمّل بروفايلك" card until the student dismisses it.

### Tracks and roadmaps
- Every student can browse all active tracks and their roadmaps. Roadmaps are read-only.
- Inactive tracks, skills, and resources are hidden from students and never deleted.

### Groups and chat
- Study and Project are the same kind of group; only the purpose and the member limit differ.
- The owner is added to `GroupMember` with role Owner when the group is created.
- The admin invites students, accepts or rejects join requests, removes members, and closes the group. The admin can't leave without closing the group.
- The admin can invite only a student who isn't a member, isn't blocked, and has no pending invitation to that group.
- A student can't ask to join a group they already belong to, and has at most one join request per group.
- A group can't go over `MaxMembers`. Accepting a request or invitation checks that.
- A removed member loses access to the chat and files. Their old messages stay.
- Only members can read a group's messages and open its files. SignalR checks membership when a connection joins a group.
- Students can't edit or delete messages. A blocked user can't send messages or use groups.
- Defaults: a student owns at most 5 groups, and a message has at most 2,000 characters. Inviting searches by name only, never by email.
- A student can have only one open report against the same target. An admin reads reports in a basic list in semester 1.
- Notifications are badges only (pending invitations and join requests), with no email or push.

### AI assistant (semester 2)
- It answers only from the student's track and the roadmap, recommends resources only from the `Resource` table, and never receives personal data.
- Replies are in Egyptian Arabic, with technical terms in English.
- If the AI service is down or takes more than 15 seconds, the assistant shows a clear "temporarily unavailable" message, and the rest of the app keeps working.

---

## 7. Services and API routes

All routes start with `/api`. A controller reads the user id from the token, calls one service method, and returns the result.

### Services

| Service | Responsibility | Release |
|---|---|---|
| AuthService, TokenService | Register, verify email, resend code, login, forgot and reset password, JWT with a role claim | 1 |
| EmailService | Sends codes with MailKit | 1 |
| ProfileService | Get and update the profile, skills, main track, photo | 1 |
| CatalogService | Tracks with their roadmaps, and the skills list | 1 |
| AssessmentService | Start an attempt, save answers, submit, get the result | 1 |
| AssessmentScoring | Pure scoring class (no database) | 1 |
| GroupService | Create, list, details, close, join requests, invitations, remove or leave | 1 |
| GroupChatService | Message history and sending, plus the SignalR hub | 1 |
| FileService | Save and serve photos, chat images, and files | 1 |
| ReportService | Create reports, list them for the admin, mark them Reviewed | 1 |
| AdminService | In semester 1, only users (block and unblock) and the reports list | 1 |
| ResourceService | Resources for a roadmap step | 2 |
| AiClient, AiChatService | Calls the AI service, with a fallback message | 2 |
| ProjectService | Project ideas | 2 |
| AdminService (full) | Tracks, roadmaps, skills, questions, resources | 2 |

### Routes

| Controller | Routes | Who |
|---|---|---|
| Auth | POST auth/register, POST auth/verify-email, POST auth/resend-code, POST auth/login, POST auth/forgot-password, POST auth/reset-password | Anyone |
| Profile | GET profile, PUT profile, PUT profile/skills, PUT profile/track, PUT profile/photo, DELETE profile/photo | Student |
| Students | GET students?search= (find students to invite), GET students/{id} (public profile) | Student |
| Catalog | GET tracks, GET tracks/{id} (with phases and steps), GET skills | Logged in |
| Assessment | GET assessment/questions, POST assessment/attempts, PUT assessment/attempts/{id}/answers, POST assessment/attempts/{id}/submit, GET assessment/attempts/{id}/result, GET assessment/attempts/latest | Student |
| Groups | GET groups?type=&trackId=&page=, POST groups, GET groups/{id}, PUT groups/{id}, POST groups/{id}/close, POST groups/{id}/leave, DELETE groups/{id}/members/{userId} | Student (edit, close, and remove are admin only) |
| Join requests | POST groups/{id}/join-requests, GET groups/{id}/join-requests, POST groups/{id}/join-requests/{requestId}/accept, POST groups/{id}/join-requests/{requestId}/reject | Student (list, accept, and reject are admin only) |
| Invitations | POST groups/{id}/invitations (body: userId), GET invitations/mine, POST invitations/{id}/accept, POST invitations/{id}/decline | Student |
| Group chat | GET groups/{id}/messages?before=, POST groups/{id}/messages (text and files), GET groups/{id}/files/{attachmentId}, SignalR hub at `/hubs/groups` | Group members only |
| Reports | POST reports | Student |
| Admin | GET admin/users, POST admin/users/{id}/block, POST admin/users/{id}/unblock, GET admin/reports, POST admin/reports/{id}/review | Admin |
| Semester 2 | Resources, AI chat (POST chat/messages, GET chat/messages), project ideas (GET projects/ideas), and the full admin CRUD | Student or Admin |

`GET students/{id}` never includes the email.

---

## 8. Frontend pages and design rules

### Pages

| Route | Page | Who | Release |
|---|---|---|---|
| / | Landing | Anyone | 1 |
| /login | Login | Anyone | 1 |
| /register | Sign-up in two steps: account (with the code), then track (pick from the list or take the assessment) | Anyone | 1 |
| /forgot-password | Email, then code, then a new password, all on one page | Anyone | 1 |
| /home | My track: the main track's roadmap, or a card to choose a track. Also the "كمّل بروفايلك" card | Student | 1 |
| /tracks | All tracks | Student | 1 |
| /tracks/:id | Track details and its roadmap | Student | 1 |
| /profile | Edit my profile: year, faculty, university, photo, bio, links, skills, and change track | Student | 1 |
| /students/:id | Another student's public profile | Student | 1 |
| /groups | List with a type filter, and a Create button with one form (type, name, description, track, max members, skills needed) | Student | 1 |
| /groups/:id | Group details, members, chat, files | Student | 1 |
| /invitations | My invitations | Student | 1 |
| /admin/users, /admin/reports | Block and unblock, review reports | Admin | 1 |
| /terms, /privacy | Static pages linked from the footer | Anyone | 1 (nice to have) |
| /chat, /projects, other /admin pages | AI assistant, project ideas, full admin | Student or Admin | 2 |

### Design rules
- Arabic only, RTL (`dir="rtl"`), Cairo font, plain CSS with logical properties. All text lives in `client/src/content/ar.ts`.
- Phone first (from 360 px wide). On a phone, the bottom bar has الرئيسية، التراكات، الجروبات، حسابي. On a laptop, the sidebar is on the right. A badge on الجروبات shows pending invitations and join requests.
- Every screen has a loading skeleton, an empty state with one button, and an error state with "جرّب تاني".
- Accessibility: contrast at least 4.5 to 1, tap targets at least 44 px, visible focus, and no horizontal scrolling.
- A `ProtectedRoute` component reads the role from the token and redirects. It is for convenience only, and the API's authorization is the real protection.
- Empty optional profile items are simply not shown on a public profile.
- Never invent numbers, ratings, or testimonials in the UI. No salaries, job-market, or internship claims.

### Color palette (indigo)

| Use | Color |
|---|---|
| Primary (buttons, links, focus ring) | #5038ED |
| Primary hover and pressed | #4128CC |
| Primary text on lavender | #3B22B8 |
| Lavender background | #F4F1FF |
| Lavender border | #D9CEFF |
| Page background | #F8FAFC |
| Cards | #FFFFFF |
| Main text | #0F172A |
| Secondary text | #475569 |
| Muted text | #64748B |
| Borders | #E2E8F0 |
| Dividers | #F1F5F9 |
| Accent orange (badges only), with dark text #0F172A | #F97316 |
| Soft orange background, with text #C2410C | #FFF3EC |
| Success | text #166534 on #DCFCE7 |
| Warning | text #92400E on #FEF3C7 |
| Error | text #991B1B on #FEE2E2 |
| CTA gradient | #5038ED to #4128CC |

Rules: status labels combine a color, an icon, and text, never color alone (pending is amber, accepted is green, rejected is red). Never put white text on the orange. On lavender, use #475569 for muted text. Use the light grey #94A3B8 only for disabled controls and decoration, never for text.

---

## 9. Seed data, reference example, and how to ask

### Seed data
- A `DbSeeder` class runs at startup only in the Development environment and only if the database is empty, so every member starts from the same data.
- **Catalog:** a few sample tracks written by the team (each with phases and steps), a list of skills, and the assessment questions with their options and weights. This file doesn't list the tracks. The AI team writes this content, and the seed script loads it.
- **Accounts** (all with password `Demo@1234`, already verified, fake data only):
  - `admin@skillio.test`: Admin.
  - `sara@skillio.test`: profile complete (photo, bio, links, skills), main track chosen, owns a study group with a few messages.
  - `omar@skillio.test`: main track chosen, member of Sara's group, and has one report against a message in Sara's group (status New).
  - `nour@skillio.test`: new account with no track yet and one pending invitation. Used for the live demo.

### Reference example
This is the pattern to copy: ownership and status checks first, then `BusinessException`, then save.

```csharp
// Skillio.Services/Groups/GroupService.cs
public async Task InviteAsync(string adminId, int groupId, string invitedUserId)
{
    var group = await _db.Groups.Include(g => g.Members)
        .FirstOrDefaultAsync(g => g.Id == groupId)
        ?? throw new BusinessException("الجروب مش موجود");

    if (group.OwnerId != adminId)
        throw new BusinessException("أدمن الجروب بس هو اللي يقدر يدعو");
    if (group.Status != GroupStatus.Open)
        throw new BusinessException("الجروب مقفول");
    if (group.Members.Count >= group.MaxMembers)
        throw new BusinessException("الجروب اكتمل");
    if (group.Members.Any(m => m.UserId == invitedUserId))
        throw new BusinessException("الطالب ده عضو في الجروب فعلاً");

    var invited = await _db.Users.FirstOrDefaultAsync(u => u.Id == invitedUserId);
    if (invited is null || invited.IsBlocked)
        throw new BusinessException("الطالب ده مش متاح");

    var pending = await _db.GroupInvitations.AnyAsync(i =>
        i.GroupId == groupId && i.InvitedUserId == invitedUserId
        && i.Status == InvitationStatus.Pending);
    if (pending)
        throw new BusinessException("الدعوة اتبعتت قبل كده");

    _db.GroupInvitations.Add(new GroupInvitation
    {
        GroupId = groupId,
        InvitedUserId = invitedUserId,
        InvitedById = adminId,
        Status = InvitationStatus.Pending,
        CreatedAt = DateTime.UtcNow
    });
    await _db.SaveChangesAsync();
}

// Skillio.Api/Controllers/GroupsController.cs
[HttpPost("{id}/invitations")]
[Authorize(Roles = "Student")]
public async Task<IActionResult> Invite(int id, CreateInvitationDto dto)
{
    await _groups.InviteAsync(User.FindFirstValue(ClaimTypes.NameIdentifier)!, id, dto.UserId);
    return NoContent();
}
```

### How to ask the AI
```text
Task: <what you want, in one sentence>
Module: <for example Groups>
Files involved: <paths, or "new">
Follow Section 4. Return complete code with the file path above each file, then 2 to 5 bullets: what it does, which files changed, and how to test it.
```

---

## 10. Build order and open items

### Build order (semester 1)
1. **Foundation:** solution setup, database, auth with email codes, error handling.
2. **Profile and tracks:** the profile, the track list, and the roadmaps.
3. **Sign-up flow and the assessment.**
4. **Groups:** create, join requests, invitations, and removing members.
5. **Group chat with files** (SignalR).
6. **Reports and the basic admin list.**

If time runs short, the chat and the reports are the first things to move to semester 2.

### Open items
- **Content owner:** the AI team writes the roadmaps, skills, assessment questions, and weights, and the seed script loads them. Without this content the app has nothing to show.
- **Admin panel:** until it is built in semester 2, new tracks are added by editing the seed script or the database.
- **Resources list:** the curated resources will be provided later (semester 2).
- **Skills and tracks link, streak, and gamification:** to be designed in semester 2.
- **Documents to update to match this file:** the SRS, the ERD, the Stitch prompts, and the handoff prompt. They still describe the skill gap, the personalized roadmap, and the old sign-up.
