<!-- Sync Impact Report:
Version change: 1.0.0 -> 1.1.0
Modified principles:
  - Original 5 principles updated with specific content.
  - New principle added: VII. Multilingual Support (including Urdu)
Added sections:
  - Content Generation & Moderation
  - Technical Implementation Standards
Removed sections: None
Templates requiring updates:
  - .specify/templates/plan-template.md: ✅ updated (implicit, no direct changes needed if generic)
  - .specify/templates/spec-template.md: ✅ updated (implicit, no direct changes needed if generic)
  - .specify/templates/tasks-template.md: ✅ updated (implicit, no direct changes needed if generic)
  - .specify/templates/commands/*.md: ✅ updated (implicit, no direct changes needed if generic)
Follow-up TODOs: None
-->
# AI Native Textbook for Physical AI & Humanoid Robotics Constitution

## Core Principles

### I. Content Quality & Clarity
Content MUST be engaging, clear, and pedagogically sound, suitable for self-study and classroom use. All explanations must be precise, avoid ambiguity, and use accessible language appropriate for the target audience.

### II. Technical Accuracy & Verifiability
All technical information, code examples, and diagrams MUST be factually correct, up-to-date, and align with current best practices in Physical AI and Humanoid Robotics. Claims MUST be verifiable.

### III. Audience Level & Progression
Content MUST be tailored for intermediate to advanced learners, assuming foundational knowledge in AI and robotics. The textbook should provide a clear learning path with gradual complexity increase.

### IV. AI Agent Integration & Enhancement
AI agents MUST be integrated to enhance learning (e.g., interactive explanations, problem-solving, code generation assistance). Agent interactions MUST be transparent and clearly distinguish AI-generated content from core textbook material.

### V. RAG Integration for Context & Depth
Retrieval-Augmented Generation (RAG) MUST be used to provide real-time updates, contextual information, and references to external research papers or datasets. RAG sources MUST be credible and cited appropriately.

### VI. Personalization & Adaptive Learning
The platform MUST offer personalization features (e.g., adaptive learning paths, progress tracking, tailored practice problems). User data for personalization MUST be handled with strict privacy protocols.

### VII. Multilingual Support (including Urdu)
The textbook and integrated AI tools MUST support multiple languages, including full content and UI localization for Urdu. Linguistic accuracy and cultural appropriateness are paramount for all supported languages.

## Content Generation & Moderation

Content generation (both human and AI-assisted) MUST adhere to a strict editorial workflow for review, factual verification, and pedagogical effectiveness. AI-generated sections require human oversight and approval before publication.

## Technical Implementation Standards

All code generated for the platform (including AI-generated code snippets) MUST be well-documented, conform to established coding standards, and undergo automated testing and security reviews. Scalability and maintainability are key considerations.

## Governance

This constitution is the foundational document guiding all aspects of project development. Amendments require a documented rationale, team consensus, and impact analysis on existing specs and code. All specifications, plans, and implementations MUST demonstrably align with these principles. Regular reviews of compliance and effectiveness are mandatory.

**Version**: 1.1.0 | **Ratified**: 2025-12-15 | **Last Amended**: 2025-12-15

# [PROJECT_NAME] Constitution
<!-- Example: Spec Constitution, TaskFlow Constitution, etc. -->

## Core Principles

### [PRINCIPLE_1_NAME]
<!-- Example: I. Library-First -->
[PRINCIPLE_1_DESCRIPTION]
<!-- Example: Every feature starts as a standalone library; Libraries must be self-contained, independently testable, documented; Clear purpose required - no organizational-only libraries -->

### [PRINCIPLE_2_NAME]
<!-- Example: II. CLI Interface -->
[PRINCIPLE_2_DESCRIPTION]
<!-- Example: Every library exposes functionality via CLI; Text in/out protocol: stdin/args → stdout, errors → stderr; Support JSON + human-readable formats -->

### [PRINCIPLE_3_NAME]
<!-- Example: III. Test-First (NON-NEGOTIABLE) -->
[PRINCIPLE_3_DESCRIPTION]
<!-- Example: TDD mandatory: Tests written → User approved → Tests fail → Then implement; Red-Green-Refactor cycle strictly enforced -->

### [PRINCIPLE_4_NAME]
<!-- Example: IV. Integration Testing -->
[PRINCIPLE_4_DESCRIPTION]
<!-- Example: Focus areas requiring integration tests: New library contract tests, Contract changes, Inter-service communication, Shared schemas -->

### [PRINCIPLE_5_NAME]
<!-- Example: V. Observability, VI. Versioning & Breaking Changes, VII. Simplicity -->
[PRINCIPLE_5_DESCRIPTION]
<!-- Example: Text I/O ensures debuggability; Structured logging required; Or: MAJOR.MINOR.BUILD format; Or: Start simple, YAGNI principles -->

### [PRINCIPLE_6_NAME]


[PRINCIPLE__DESCRIPTION]

## [SECTION_2_NAME]
<!-- Example: Additional Constraints, Security Requirements, Performance Standards, etc. -->

[SECTION_2_CONTENT]
<!-- Example: Technology stack requirements, compliance standards, deployment policies, etc. -->

## [SECTION_3_NAME]
<!-- Example: Development Workflow, Review Process, Quality Gates, etc. -->

[SECTION_3_CONTENT]
<!-- Example: Code review requirements, testing gates, deployment approval process, etc. -->

## Governance
<!-- Example: Constitution supersedes all other practices; Amendments require documentation, approval, migration plan -->

[GOVERNANCE_RULES]
<!-- Example: All PRs/reviews must verify compliance; Complexity must be justified; Use [GUIDANCE_FILE] for runtime development guidance -->

**Version**: [CONSTITUTION_VERSION] | **Ratified**: [RATIFICATION_DATE] | **Last Amended**: [LAST_AMENDED_DATE]
<!-- Example: Version: 2.1.1 | Ratified: 2025-06-13 | Last Amended: 2025-07-16 -->
