# V Campus 720-degree portfolio update

## Objective
Present the brochure's expanded institutional portfolio and the poster's student development positioning, while keeping the homepage concise. Planning only: this plan does not authorize product backend work or deployment.

## References and scope
- VCampus_Premium_Feature_Brochure.pdf: 13 pages, numbered capabilities 001–170, including proposed enhancements.
- MedScore poster: competency intelligence, behavioural and growth insights, institutional interventions, and medical-college use case.
- Connected-path reference image: use its continuous line, alternating nodes and concise labels as visual inspiration; do not copy branding or unrelated ERP capabilities.
- Existing site already covers interviews, competency assessment, coaching, GD management, sentiment, recruitment, governance and a student career workflow. Extend and connect these instead of duplicating them.
- Institutions and employers remain the acquisition audience. Students participate through institutions; no student signup funnel.

## Positioning decisions
- Keep the current approved hero H1: “360° AI Interview, Competency Analysis and Behavioural Insights”. The brochure's alternative cover headline is not an automatic replacement.
- Add the framework statement: “360° Competency Intelligence + 360° Behavioural & Growth Insights”. Use “720° Student Development Intelligence” as the combined framework label.
- Supporting line: “Complete Student Development Intelligence for Future-Ready Professionals.”
- Closing line: “One Student. Complete Development Intelligence.”
- Use “360° scorecards. 720° assessment.” on the relevant assessment/scorecard content, with an explanation: competency plus observable behavioural evidence, with growth tracked over time. Never imply mathematical completeness, two independent score sums or an accuracy percentage.
- Keep “Beyond AI Interviews. The Future of Career Intelligence.” and “From Student Potential to Professional Excellence.” as secondary brand language; avoid displaying all taglines together.
- Keep the word “healthcare” out of the broad headline and tagline. Medical colleges are a specific institutional use case, not a sitewide rebrand.
- Behavioural insights mean observable responses and professional conduct; growth means comparable assessment and activity evidence. No emotion/personality inference or autonomous hiring claims.

## Homepage composition
1. Existing hero and slideshow, with concise framework/supporting copy replacing redundant copy rather than adding a wall of text. Preserve organizational demo CTA.
2. Existing six capability cards, revised summaries and destination links.
3. One compact two-part 720° explanation: Competency Intelligence and Behavioural & Growth Insights. Integrate into the capability area rather than add a second full feature grid.
4. Existing compact student journey restyled as a continuous connected path: Assess → Understand → Coach & Mentor → Reassess → Discuss & Place → Measure Growth. Link to the full Career Intelligence journey. Do not add a second homepage journey.
5. Retain the GD and post-interview spotlights; trim repeated copy where necessary.
6. One compact MedScore 720° spotlight with Academic, Simulated Clinical and Professional labels, an “Explore Medical Colleges” link and a clear proposed-extension status.
7. Full-portfolio link instead of an extra homepage grid for administration, communication, employer CRM and subscriptions.
8. Existing institutional/employer audience area and closing CTA with the new closing line.
Do not expand the homepage innovation grid or publish 170/14/11 counters as current live capability counts.

## Connected workflow design
- Existing owners: src/components/student-improvement-journey.jsx and src/components/ui/student-career-workflow.jsx, with their styles; full journey is on /career-intelligence.
- Reuse the existing 11-stage content and keyboard controls as the basis of the detailed student journey. Include explicit mentor and GD context within the appropriate stages without deleting the current profile, resume, role, assessment, gap, coaching, reassessment, readiness, placement and outcome story.
- Desktop: continuous blue/teal path, alternating node positions, consistent icons, brief labels and selected-stage detail. Reuse existing beam/line patterns where suitable, not a new graph dependency.
- Mobile: vertical connected path with readable labels and details. No sideways scrolling required to read the journey.
- Keep semantic ordered lists, keyboard selection, visible focus, optional pause and reduced-motion behavior. Lines are decorative; meaning must not depend on animation or color.
- Administration, employer relationships and communication are supporting platform capabilities, not fictional steps every student must complete.
- Do not add Learning Management System, Finance, E-Commerce, Fund Raising or Degree Audit from the reference image as V Campus offerings.

## Detailed portfolio content
Use the existing /platform page as the full-portfolio hub. Group brochure capabilities into its 14 portfolio categories; these are content categories, not necessarily 14 new top-level menu entries. Use concise summaries, deeper destination sections and accordions for lengthy capability lists. Preserve the existing eight module routes and six-card homepage layout.

### Administration and commercial management (001–008, 131–143)
Cover onboarding wizard; institutional, academic, student, staff and mentor records; ERP/bulk imports; approvals; service dates and renewals; institutional student limits; per-student sessions and interview hours; allowed interview/coaching durations; usage by institution and role; login activity; feedback and subscription extension. Separate buyer-facing operational benefits from super-admin detail.

### Interviews and assessment (009–036)
Extend existing resume, interview, assessment, competency and scorecard pages. Cover ATS/JD alignment; personalized mock/live interviews; multi-avatar panels; configured 10/20/30-minute sessions; multilingual, technical and HR interviews; transcript and feedback; 360° scorecards; 720° assessment; technical, communication, cognitive, leadership and observable professional behaviour; ReadyScore, InterviewIQ, skill gaps, comparisons, exports and CareerPass. Explain “Emotional Competency Insights” conservatively as contextual observable professional responses, not inferred feelings.

### Coaching and mentoring (037–048, 087–095)
Extend coaching and introduce distinct mentor-management content: CareerTwin, roadmaps, practice, voluntary motivation/guidance, multilingual coaching, qualified forecasting, below-target support, reviewed follow-ups, reassessment and coaching utilization. Include mentor mapping, two-way discussions, resources/attachments, tasks, target dates, pending/completed/overdue tracking, feedback and coordinated interventions.

### GD and multi-round placement (049–075)
Reuse the existing GD page, management section and visuals. Add missing specifics only: approved/configurable eligibility, groups of 3/4/5, topics, 20/30-minute scheduling, notifications, moderation, participation, attendance and distinct scorecards. Expand placement/recruitment content for written tests, technical/GD/HR rounds, stage-wise marks, human-confirmed selection, authorized offer-letter upload/viewing, placement history and conversion trends.

### Student experience and communication (076–086, 107–115)
Retain sentiment/competency separation and existing consent protections. Add distinct centralized communication content for announcements, targeted batch/degree/department/student messages, verified email delivery, attachments, replies, acknowledgment, history and delivery/response monitoring. Keep early alerts and intervention effectiveness qualified by deployment.

### Employer relationship intelligence (096–106)
Add an institutional employer-CRM destination or clearly discoverable portfolio section: employer/company records, contacts, interactions, appointments, reminders, drive history, opportunity pipeline, hiring requirements and engagement analytics. Connect to Recruitment Intelligence and the employer audience page; preserve human review and permissions.

### Management intelligence (116–130)
Organize the 15 dashboard perspectives by student/mentor, placement/recruiter and institutional/super-admin roles. Include coaching, GD, assessment, sentiment, employer CRM, communication, agent activity, institution and cross-institution usage/subscription views. Describe scope without building dashboard backends or fabricating data. Existing approved previews remain illustrative.

### Governance (144–156)
Extend existing implementation content only where missing: multi-institution segregation, roles, ERP/API and imports, consent, controlled sharing, explainability, human approval, audit records, accessibility, authorized exports and correction/appeals. Link from every new destination.

## MedScore 720° medical-college use case (157–170)
- Proposed destination /solutions/medscore-720 with H1 “MedScore 720° for Medical Colleges”. Keep “Proposed extension” visible until availability is confirmed.
- Present three groups: Academic, Simulated Clinical and Professional Development.
- Include all 14 brochure capabilities: medical knowledge, clinical reasoning, virtual patients, clinical case interviews, viva, OSCE/OSPE, patient communication, educational clinical decision-making, ethics/professionalism, safety awareness, simulated documentation, supervised internship readiness, career preparation and combined competency/behaviour scorecards.
- Poster additions: clinical/competency versus behavioural/growth lens; AI coaching and personalized plans; dean/HOD/faculty visibility; early gap identification; mentor interventions; progress by batch/department; AETCOM-related educational support with no accreditation/compliance claims.
- Mention medical, nursing, dental, pharmacy and allied programmes only as scoped institutional audiences. Medical tools are educational simulations, not clinical decision-making or patient-care systems.
- Do not invent 24 domain names. Until supplied, omit the “24 macro-level domains” marketing count.
- Use adapted broad wording rather than publish the unedited poster's healthcare tagline sitewide. Any poster/sample numerical score is illustrative, not measured performance.

## Execution order and acceptance
1. Finalize a capability-to-page/status map for all numbered brochure entries. Reconcile 11 brochure innovations versus 12 website innovations (Faculty & Mentor Intervention Engine is the extra website entry); consolidate placement only when its content remains represented.
2. Implement the 720° framework copy on existing assessment/scorecard/competency pages; verify the two lenses and degree symbols are consistent and evidence-led.
3. Restyle the existing workflow, then integrate the compact version and two-lens explanation into the homepage. Preserve current functional links, controls and acquisition audiences.
4. Add the proposed medical destination and minimal homepage spotlight; verify all 14 capabilities and poster themes are represented without clinical-use claims.
5. Expand administration/commercial, mentoring, employer CRM and communication destinations/sections. Complete the remaining brochure mapping in placement and management content.
6. Connect navigation, related pages, institutional/employer audience pages, SEO titles/descriptions, breadcrumbs, canonical routes, prerendering and sitemap. Add relevant organizational demo interest options if new solution names are exposed there; preserve delivery integration.
7. Review homepage density and remove repeated paragraphs, not substantive capability coverage. Verify counts/status language and all page/anchor links.
8. Run npm run build and node --test scripts/*.test.mjs. Update workflow tests for intentional stage/markup changes. Add focused checks for new routes, medical status, broad messaging, complete content mapping and no student registration. Browser-check 320/768/1024/1440 widths, keyboard navigation, reduced motion, images and console errors. Push/deploy only when requested.

## Boundaries and unresolved inputs
- This is marketing-site implementation, not backend creation for assessments, medical simulations, CRM, communication, dashboards or subscriptions.
- Brochure counts include proposed features. Do not present them as deployed totals. Confirm status before switching proposed language to available language.
- No current hero replacement, deletion of innovations, fabricated domain list or unsupported clinical/scoring claim is required to execute the rest of the plan.
- Keep implementation choices in this file and tasks/todo.md, not in public visitor copy.

## Implementation status
Implemented the marketing content and local preview. All 170 brochure references are mapped in capability-map.md. Build and 22 tests pass. Homepage and medical-page width checks pass at 320, 768, 1024 and 1440 pixels; catalogue mouse/keyboard, journey arrow-key and reduced-motion checks pass. No backend features or production deployment were added.


## Owner-confirmed revisions
MedScore is an existing product: proposed labels were removed from the website and demo interests. The poster is a content reference only. The medical hero uses a generated learning photograph. The original arrow and button styles were restored at the owner's request. Git commit and push are now authorized; no separate deployment was requested.
