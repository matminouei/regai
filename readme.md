# Regulatory Compliance Assistant — Frontend Demo

## 1. Objective

Build a simple, functional frontend prototype of an AI-powered regulatory compliance assistant.

The purpose is to demonstrate the complete product concept, its main capabilities, workflows and interactions.

This is a proof of concept, not a production application.

### Development constraints

- Target implementation effort: 1–2 hours.
- Frontend only.
- No backend or database.
- No actual LLM integration.
- No actual GraphRAG implementation.
- No actual regulatory reasoning engine.
- Use hardcoded mock data.
- Prioritize coverage of functionality over visual sophistication.
- Use existing UI components wherever possible.
- Avoid unnecessary abstractions and dependencies.

The application should be clean, professional and easy to navigate. It does not need to look flashy or highly polished.

## 2. Technology stack

Use:

- React
- Vite
- TypeScript
- React Router
- Tailwind CSS
- React Flow for graph visualization
- Lucide icons

Use React state and static TypeScript or JSON files for mock data.

Use the same graph visualization library for knowledge graphs, decision trees, product architecture and agent workflows.

Do not introduce additional frameworks unless absolutely necessary.

## 3. Application layout

Create a simple persistent sidebar, top header and main content area.

Sidebar navigation:

```text
Regulatory Compliance Assistant

Overview
  Dashboard

Knowledge Base
  Regulatory Library
  Knowledge Graph
  Requirements

Decision Models
  Decision Explorer
  Scenario Testing

Projects
  Project Overview
  Documents
  Product Model

Assessment
  Autonomous Examiner
  Compliance Matrix
  Evidence & Findings

AI Assistant
  Compliance Copilot

Management
  Agent Workflow
  Regulatory Changes
  Reports
  Settings
```

Use standard tables, cards, tabs, forms, badges and expandable sections throughout the application.

## 4. Pages and functionality

Implement the following 18 pages. Keep each page focused and relatively simple.

| Route | Page | Main functionality |
|---|---|---|
| `/` | Dashboard | Overall system overview |
| `/regulations` | Regulatory Library | Browse regulatory sources |
| `/knowledge-graph` | Knowledge Graph | Explore regulatory relationships |
| `/requirements` | Requirements | Browse atomic requirements |
| `/decisions` | Decision Explorer | Inspect and execute decision models |
| `/scenarios` | Scenario Testing | Test product configurations |
| `/projects` | Project Overview | Inspect product information |
| `/documents` | Documents | Browse engineering documents |
| `/product-model` | Product Model | Explore product components and facts |
| `/examiner` | Autonomous Examiner | Simulate automated assessment |
| `/assessment` | Compliance Matrix | Inspect requirement assessment results |
| `/findings` | Evidence & Findings | Inspect evidence gaps and findings |
| `/copilot` | Compliance Copilot | Mock AI assistant |
| `/agents` | Agent Workflow | Visualize agent orchestration |
| `/changes` | Regulatory Changes | Demonstrate impact analysis |
| `/reports` | Reports | Display generated assessment report |
| `/settings` | Settings | Show system configuration |
| `/coverage` | Coverage & Verification | Demonstrate completeness and rule validation |

Use tabs, expandable rows and detail panels instead of creating additional detail routes.

# 5. Shared demonstration data

Use one fictional engineering project consistently throughout the application.

## Example project

**Industrial Edge Controller X200**

Product characteristics:

- Industrial IoT device
- Embedded Linux
- Ethernet and wireless connectivity
- Remote software updates
- Cloud connectivity
- AI-powered predictive maintenance
- Diagnostic data collection
- Intended for the European market

## Regulatory frameworks

Include:

- EU Cyber Resilience Act
- EU AI Act
- GDPR
- Machinery Regulation
- Radio Equipment Directive
- IEC 62443

All regulatory classifications, interpretations and assessment results are illustrative demonstration data, not verified legal conclusions.

## Engineering documents

Include approximately eight mock documents:

- Product specification
- System architecture
- Software architecture
- Cybersecurity risk assessment
- Threat model
- Software bill of materials
- Firmware update design
- Verification test report

## Dataset size

Keep the dataset small but interconnected.

| Entity | Quantity |
|---|---:|
| Projects | 1 |
| Regulatory frameworks | 6 |
| Atomic requirements | 20 |
| Decision models | 5 |
| Product facts | 15 |
| Product components | 8 |
| Engineering documents | 8 |
| Evidence records | 10 |
| Test scenarios | 8 |
| Findings | 5 |
| Agent workflows | 1 |
| Assessment reports | 1 |

Use consistent IDs across the entire application so related entities can reference each other.

# 6. Page specifications

## 6.1 Dashboard

Display simple summary cards:

- Regulatory frameworks: 6
- Atomic requirements: 20
- Decision models: 5
- Project documents: 8
- Open findings: 5
- Requirements coverage: 85%

Below the cards, display the project summary, recent assessment results and links to the main features.

Include a prominent Start Compliance Examination button.

## 6.2 Regulatory Library

Display a table containing regulatory frameworks.

Columns:

- Name
- Jurisdiction
- Category
- Requirements count
- Decision models count
- Knowledge base status

Selecting a regulation opens a detail panel with its description, example clauses, extracted requirements and linked decision models.

Include a mock Add Regulatory Source button.

## 6.3 Knowledge Graph

Use React Flow to display a predefined regulatory knowledge graph.

Include nodes representing:

- Regulations
- Articles
- Requirements
- Definitions
- Exceptions
- Standards
- Decision models
- Evidence

Example relationship:

```text
Regulation
    → Article
        → Requirement
            → Decision Model
            → Evidence Criteria
```

Support zoom, pan and node selection.

Selecting a node displays its properties, source and relationships in a side panel.

Do not implement dynamic graph expansion, graph queries or advanced layouts.

## 6.4 Requirements

Display a searchable table of approximately 20 atomic requirements.

Columns:

- ID
- Requirement
- Regulatory framework
- Source clause
- Applicability conditions
- Decision model
- Review status

Selecting a requirement displays its full description, source reference, conditions, exceptions and required evidence.

Include links to the associated decision model.

## 6.5 Decision Explorer

Create five predefined decision models:

1. Regulatory applicability.
2. Product connectivity classification.
3. Cybersecurity obligation determination.
4. AI system classification.
5. Evidence sufficiency assessment.

Allow switching between models using a dropdown.

Display each model as a simple decision graph.

Example:

```text
Is the product connected?
        │
    Yes / No
        │
Is the target market in scope?
        │
    Yes / No
        │
Does an exemption apply?
        │
    Yes / No / Unknown
        │
Applicability outcome
```

Provide three tabs:

- Decision graph
- Decision table
- Simulation

In simulation mode, allow the user to select input values and execute simple hardcoded conditional logic.

Highlight the evaluated graph path and display the result.

Include unknown or undetermined outcomes where information is missing.

Do not build a graphical decision editor.

## 6.6 Scenario Testing

Provide a basic product configuration form.

Fields:

- Product type
- Target market
- Connectivity
- AI functionality
- Personal data processing
- Safety relevance
- Economic operator

Include a Run Scenario button that evaluates a few simple demonstration rules.

Below the form, display eight predefined scenarios with expected outcomes and simulated test results.

Include a mock Generate Scenarios button that reveals additional predefined scenarios.

## 6.7 Coverage & Verification

Demonstrate how regulatory knowledge and decision model completeness could be measured.

Display simple progress bars for:

- Regulatory clause coverage
- Requirement coverage
- Decision model coverage
- Exception coverage
- Evidence criteria coverage
- Test scenario coverage
- Expert validation coverage

Display a table of simulated verification findings:

- Missing decision branch
- Unhandled exception
- Overlapping rules
- Contradictory outcome
- Missing evidence criteria

Include a Run Verification button that displays mock verification results.

No formal verification engine is required.

## 6.8 Project Overview

Display the Industrial Edge Controller X200 project.

Show:

- Product description
- Intended purpose
- Target market
- Product characteristics
- Regulatory frameworks under consideration
- Project documents
- Latest assessment summary

Provide links to Documents, Product Model and Autonomous Examiner.

## 6.9 Documents

Display the eight mock engineering documents in a table.

Columns:

- Filename
- Document type
- Revision
- Processing status
- Extracted facts

Selecting a document shows sample text and extracted product facts.

Include a simulated document upload button.

No real document parsing or PDF rendering is required.

## 6.10 Product Model

Display a predefined product architecture graph:

```text
Industrial Edge Controller
    ├── Hardware
    │   ├── Processor
    │   ├── Ethernet
    │   └── Wireless Module
    ├── Software
    │   ├── Operating System
    │   └── Update Manager
    └── Cloud Service
```

Selecting a component shows its properties, related requirements and evidence.

Include a separate tab displaying extracted product facts.

Example:

| Fact | Value | Source |
|---|---|---|
| Internet connectivity | Yes | System Architecture |
| Remote updates | Yes | Firmware Design |
| Embedded AI | Yes | Product Specification |
| Personal data processing | Unknown | Further review required |

## 6.11 Autonomous Examiner

This is the most important demonstration page.

Provide a simple configuration form:

- Select project.
- Select regulatory frameworks.
- Select engineering documents.
- Start examination.

Clicking Start Examination should initiate a simulated sequential workflow.

```text
1. Discover project documents
2. Extract product facts
3. Construct product knowledge graph
4. Determine regulatory applicability
5. Identify applicable requirements
6. Execute decision models
7. Examine supporting evidence
8. Identify compliance gaps
9. Verify findings
10. Generate draft report
```

Use JavaScript timers to progressively mark stages as completed.

Display a progress bar and a simple execution log.

Example:

```text
8 documents discovered.
15 product facts extracted.
5 decision models evaluated.
16 potentially applicable requirements identified.
5 findings generated.
Draft assessment report completed.
```

After completion, display the assessment summary and links to the Compliance Matrix, Findings and Reports pages.

The complete simulated execution should take approximately 10–15 seconds.

## 6.12 Compliance Matrix

Display a table linking regulatory requirements to project assessment results.

Columns:

- Requirement ID
- Requirement description
- Regulation
- Applicability
- Assessment status
- Evidence
- Decision model

Use status badges:

- Satisfied
- Partially satisfied
- Potential nonconformity
- Missing evidence
- Not applicable
- Undetermined
- Expert review required

Selecting a row displays the assessment justification, product facts, decision path and evidence references.

Provide links to the associated requirement and decision model.

## 6.13 Evidence & Findings

Create two tabs: Evidence and Findings.

The Evidence tab displays engineering documents and the requirements they support.

The Findings tab displays five sample compliance findings.

Example finding:

**Insufficient evidence for secure software update verification**

- Requirement: Authenticated software updates.
- Product component: Update Manager.
- Observed fact: Remote software updates are supported.
- Existing evidence: Firmware update design.
- Missing evidence: Negative-signature verification test.
- Assessment: Compliance not fully demonstrated.
- Recommended action: Provide additional verification evidence.

Include a simple traceability visualization:

```text
Regulatory Source
    → Requirement
    → Decision Model
    → Product Fact
    → Engineering Control
    → Evidence
    → Finding
```

This can be implemented as a horizontal series of linked cards rather than another interactive graph.

## 6.14 Compliance Copilot

Create a basic chat interface with predefined questions:

- Which regulations potentially apply to this product?
- Why is this requirement applicable?
- What evidence is missing?
- What happens if we remove wireless connectivity?
- Explain the secure software update finding.
- Which regulatory decisions require human review?

Selecting a question displays a predefined response with links to relevant requirements, decision models and evidence.

Free-text input can display the closest predefined response or a generic demonstration response.

No real AI API is required.

## 6.15 Agent Workflow

Display a predefined workflow graph:

```text
Document Discovery Agent
            ↓
Product Fact Extraction Agent
            ↓
Regulatory Applicability Agent
            ↓
Decision Engine
            ↓
Evidence Assessment Agent
            ↓
Gap Analysis Agent
            ↓
Verification Agent
            ↓
Report Generation Agent
            ↓
Human Expert Review
```

Clicking an agent displays its responsibilities, inputs, outputs and intended tools.

No workflow editor is required.

## 6.16 Regulatory Changes

Display three fictional regulatory change events, clearly marked as simulated.

Selecting an event displays:

- Affected regulatory clauses
- Affected requirements
- Affected decision models
- Affected product components
- Required reassessment activities

Demonstrate the concept of continuous compliance and change impact analysis.

## 6.17 Reports

Display a predefined draft compliance assessment report containing:

- Executive summary
- Product description
- Regulatory scope
- Applicable requirements
- Assessment methodology
- Compliance results
- Evidence gaps
- Recommended engineering actions
- Decision traceability
- Limitations
- Human review requirements

Include a Print Report button using the browser's print functionality.

## 6.18 Settings

Display simple configuration sections representing the intended future architecture:

| Component | Planned technology |
|---|---|
| Language model | OpenAI / configurable |
| Knowledge graph | Neo4j |
| Vector database | pgvector |
| Decision engine | DMN / Drools |
| Formal verification | Z3 |
| Agent orchestration | LangGraph |
| Document processing | Docling |
| Engineering integrations | MCP / APIs |

These settings are informational. No real connections are required.

# 7. Implementation structure

Keep the file structure simple.

```text
src/
├── App.tsx
├── main.tsx
├── components/
│   ├── Sidebar.tsx
│   ├── Layout.tsx
│   ├── DataTable.tsx
│   ├── StatusBadge.tsx
│   ├── GraphViewer.tsx
│   └── DetailPanel.tsx
├── pages/
│   ├── Dashboard.tsx
│   ├── Regulations.tsx
│   ├── KnowledgeGraph.tsx
│   ├── Requirements.tsx
│   ├── Decisions.tsx
│   ├── Scenarios.tsx
│   ├── Coverage.tsx
│   ├── Projects.tsx
│   ├── Documents.tsx
│   ├── ProductModel.tsx
│   ├── Examiner.tsx
│   ├── Assessment.tsx
│   ├── Findings.tsx
│   ├── Copilot.tsx
│   ├── Agents.tsx
│   ├── Changes.tsx
│   ├── Reports.tsx
│   └── Settings.tsx
├── data/
│   └── mockData.ts
└── styles.css
```

Reuse shared components. Keep all mock data in one centralized file unless splitting it becomes necessary.

# 8. Implementation priorities

Implement in the following order:

1. Initialize Vite and create the application layout.
2. Implement all routes and sidebar navigation.
3. Create centralized interconnected mock data.
4. Implement table-based pages.
5. Implement the reusable React Flow graph viewer.
6. Implement decision simulation.
7. Implement the autonomous examination workflow.
8. Implement findings, evidence and report pages.
9. Add the predefined copilot responses.
10. Check navigation and fix compilation errors.

If implementation effort becomes excessive, simplify individual pages rather than removing entire capabilities.

# 9. Explicitly excluded features

Do not implement:

- Authentication
- User management
- Multiple projects
- Real file processing
- Database persistence
- Complex graph editing
- Custom graph layout algorithms
- Drag-and-drop workflow builders
- Real regulatory source retrieval
- Real AI agents
- Advanced dashboard charts
- Guided onboarding tours
- Dark mode
- Complex animations
- Integration marketplaces
- PDF generation libraries
- Production security architecture

These features are outside the scope of the initial demo.

# 10. Acceptance criteria

The demo is complete when:

- All 18 pages are accessible through the sidebar.
- Every page demonstrates its intended functionality.
- Mock data is consistent across pages.
- Regulatory and product graphs are interactive.
- At least one decision model can be simulated.
- The autonomous examination runs from start to finish.
- Assessment findings can be traced to requirements and evidence.
- A draft compliance report can be viewed.
- The application runs locally without API keys.
- There are no compilation errors.
- All assessment results are clearly identified as simulated.

# 11. Instructions to Codex

Implement the application directly.

Do not spend significant time on architectural planning, elaborate styling or unnecessary abstractions.

Use simple layouts, reusable components and hardcoded mock data.

A basic working page is preferable to an incomplete sophisticated page.

Prioritize demonstrating the complete system concept and the relationships between regulatory knowledge, product knowledge, decision models, evidence and compliance assessments.

The application should be runnable using:

```bash
npm install
npm run dev
```

Run the build and resolve compilation errors before finishing.
