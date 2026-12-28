export const project = "Industrial Edge Controller X200";
export const purpose =
  "Industrial IoT gateway for machine monitoring and AI-powered predictive maintenance in European factories.";
export const regs = [
  [
    "EU Cyber Resilience Act",
    "CRA",
    "Cybersecurity",
    "Connected product security and vulnerability handling",
  ],
  [
    "EU AI Act",
    "AIA",
    "Artificial intelligence",
    "AI classification, documentation and oversight",
  ],
  [
    "GDPR",
    "GDPR",
    "Data protection",
    "Processing and protection of personal data",
  ],
  [
    "Machinery Regulation",
    "MR",
    "Machine safety",
    "Machine controls and safe operation",
  ],
  [
    "Radio Equipment Directive",
    "RED",
    "Radio equipment",
    "Wireless performance and safety",
  ],
  [
    "IEC 62443",
    "IEC",
    "Industrial security",
    "Industrial automation and control system security",
  ],
];
export const docs = [
  "Product specification",
  "System architecture",
  "Software architecture",
  "Cybersecurity risk assessment",
  "Threat model",
  "Software bill of materials",
  "Firmware update design",
  "Verification test report",
];
export const parts = [
  "Hardware",
  "Processor",
  "Ethernet",
  "Wireless Module",
  "Software",
  "Operating System",
  "Update Manager",
  "Cloud Service",
];
export const facts = [
  ["Embedded AI", "Predictive maintenance", 0, 1],
  ["Market", "European Union", 0, 0],
  ["Internet connectivity", "Yes", 1, 2],
  ["Wireless", "Wi-Fi 6", 1, 3],
  ["Processor", "ARM64", 1, 1],
  ["Operating system", "Embedded Linux", 2, 5],
  ["Diagnostics", "Cloud telemetry", 2, 7],
  ["Personal data processing", "Unknown • review needed", 3, 7],
  ["Safety control", "No", 3, 0],
  ["Untrusted input", "Network packets", 4, 2],
  ["Threat", "Firmware substitution", 4, 6],
  ["Component inventory", "Versioned packages", 5, 4],
  ["Remote updates", "Yes", 6, 6],
  ["Signature check", "Designed", 6, 6],
  ["Transport encryption", "Tested", 7, 7],
] as const;
export const models = [
  [
    "Regulatory applicability",
    "Connected product",
    "EU market",
    "Exemption absent",
    "Potentially applicable",
    "Outside scope",
  ],
  [
    "Product connectivity classification",
    "Network interface",
    "External network access",
    "Wireless enabled",
    "Wireless networked",
    "Limited or wired only",
  ],
  [
    "Cybersecurity obligation determination",
    "Digital product",
    "Network access",
    "Remote updates",
    "Secure update controls required",
    "Review baseline controls",
  ],
  [
    "AI system classification",
    "Embedded AI",
    "Safety function",
    "Critical use",
    "Elevated risk review",
    "Standard scope review",
  ],
  [
    "Evidence sufficiency assessment",
    "Control documented",
    "Test available",
    "Test passed",
    "Sufficient",
    "Evidence gap",
  ],
];
export const statuses = [
  "Satisfied",
  "Partially satisfied",
  "Potential nonconformity",
  "Missing evidence",
  "Not applicable",
  "Undetermined",
  "Expert review required",
];
export const evidence = [
  "Signature validation design",
  "Architecture boundary diagram",
  "Network attack analysis",
  "Package inventory",
  "AI purpose statement",
  "Runtime isolation design",
  "Safety scope review",
  "TLS verification",
  "Radio interface diagram",
  "Telemetry flow description",
];
export const sources = [6, 1, 4, 5, 0, 2, 3, 7, 1, 2];
const rows = [
  [
    "Authenticated software updates",
    0,
    "Annex I §1",
    2,
    12,
    0,
    1,
    "Negative-signature verification test",
    "Run a tampered firmware test and attach rejection logs.",
  ],
  ["Protect data in transit", 0, "Annex I §1", 1, 14, 7, 0],
  ["Document attack surfaces", 0, "Art. 13", 0, 9, 2, 0],
  ["Inventory dependencies", 0, "Annex I §2", 4, 11, 3, 0],
  [
    "Track known vulnerabilities",
    0,
    "Annex I §2",
    4,
    11,
    3,
    2,
    "Current vulnerability triage record",
    "Compare the inventory against advisories and document remediation.",
  ],
  ["Document intended AI use", 1, "Art. 11", 3, 0, 4, 0],
  ["Classify safety functions", 1, "Art. 6", 3, 8, 6, 0],
  [
    "Define human oversight",
    1,
    "Art. 14",
    3,
    0,
    4,
    6,
    "Operator override procedure",
    "Document how operators can reject predictions.",
  ],
  ["Map diagnostic data flows", 2, "Art. 30", 0, 6, 9, 0],
  ["Encrypt telemetry", 2, "Art. 32", 1, 14, 7, 0],
  [
    "Limit data retention",
    2,
    "Art. 5",
    4,
    7,
    9,
    5,
    "Confirmed data categories and retention period",
    "Review diagnostic payloads and set a deletion schedule.",
  ],
  ["Assess machine hazards", 3, "Annex III §1", 0, 8, 6, 0],
  ["Provide emergency stop", 3, "Annex III §1.2", 0, 8, -1, 4],
  ["Prevent unexpected starts", 3, "Annex III §1.2", 0, 8, -1, 4],
  ["Identify radio interfaces", 4, "Art. 3", 1, 3, 8, 0],
  ["Document radio integration", 4, "Art. 10", 1, 3, 1, 0],
  [
    "Verify spectrum performance",
    4,
    "Art. 3(2)",
    4,
    3,
    8,
    3,
    "Radio spectrum test report",
    "Commission a spectrum test on the integrated module.",
  ],
  ["Separate network zones", 5, "3-3 SR 5.1", 1, 2, 1, 0],
  ["Isolate application processes", 5, "4-2 CR 2.4", 4, 5, 5, 0],
  ["Analyze untrusted inputs", 5, "4-1 SM", 0, 9, 2, 0],
] as const;
const descriptions = [
  "Verify the publisher and integrity of every firmware image before installation. Reject invalid signatures.",
  "Encrypt diagnostic traffic between the gateway and the cloud service.",
  "Identify exposed interfaces, trust boundaries and plausible attack paths.",
  "Record each shipped software component and its version in the release inventory.",
  "Review dependencies for known vulnerabilities and track decisions to closure.",
  "Describe the maintenance predictions, intended operators and limits of use.",
  "Determine whether model predictions can initiate safety-critical actions.",
  "Give operators a documented way to disregard or override predictions.",
  "Document the origin, destination and purpose of diagnostic fields.",
  "Protect telemetry in transit using authenticated encrypted channels.",
  "Define how long personal diagnostic records are kept and when they are deleted.",
  "Assess machine hazards associated with gateway outputs and failures.",
  "Provide an emergency stop for equipment under direct control.",
  "Prevent unintended actuation after a restart or reconnection.",
  "Identify the installed radio module and supported wireless interfaces.",
  "Record how the radio module integrates with the controller and enclosure.",
  "Demonstrate spectrum performance with tests of the integrated device.",
  "Document network boundaries and permitted cross-zone traffic.",
  "Separate application processes from privileged operating system services.",
  "Evaluate malformed network packets and other untrusted inputs in the threat model.",
];
export const reqs = rows.map(
  ([name, reg, clause, model, fact, ev, status, gap, action], i) => {
    const [label, value, , part] = facts[fact];
    const condition = [
      "Connected EU product",
      "Network interface present",
      "Remote updates enabled",
      "AI functionality enabled",
      "Engineering control in scope",
    ][model];
    return {
      id: "REQ-" + String(i + 1).padStart(3, "0"),
      name,
      description: descriptions[i],
      reg,
      clause,
      model,
      fact,
      part,
      ev,
      status,
      gap,
      action,
      condition,
      observed: label + ": " + value,
      proof: evidence[ev] || "None",
      scope: status === 4 ? "No" : status === 5 ? "Unknown" : "Yes",
      exception:
        reg === 3
          ? "No machine actuation for start or stop controls"
          : reg === 4
            ? "Radio removed"
            : "Feature absent or product excluded from scope",
    };
  },
);
export type Req = Omit<(typeof reqs)[number], "gap" | "action"> & {
  gap?: string;
  action?: string;
};
export const decision = (r: Req) => "/decisions?model=" + r.model;
export const requirement = (r: Req) => "/requirements?id=" + r.id;
export const finding = (r: Req) => "/findings?id=" + r.id;
export const trace = (r: Req) => [
  regs[r.reg][1] + " " + r.clause,
  r.id,
  models[r.model][0],
  r.observed,
  parts[r.part] + " · " + r.name,
  r.proof,
  r.gap || statuses[r.status],
];
export const steps = [
  "Discover project documents",
  "Extract product facts",
  "Construct product knowledge graph",
  "Determine regulatory applicability",
  "Identify applicable requirements",
  "Execute decision models",
  "Examine supporting evidence",
  "Identify compliance gaps",
  "Verify findings",
  "Generate draft report",
];
export const changes = [
  ["Update testing guidance revised", 0],
  ["Oversight documentation expanded", 7],
  ["Spectrum test criteria updated", 16],
] as const;
export const coverage = [
  "Regulatory clause",
  "Requirement",
  "Decision model",
  "Exception",
  "Evidence criteria",
  "Test scenario",
  "Expert validation",
];
export const issues = [
  "Missing decision branch",
  "Unhandled exception",
  "Overlapping rules",
  "Contradictory outcome",
  "Missing evidence criteria",
];
export const tech = [
  "Language model",
  "Knowledge graph",
  "Vector database",
  "Decision engine",
  "Formal verification",
  "Agent orchestration",
  "Document processing",
  "Engineering integrations",
];
export const tools = [
  "OpenAI / configurable",
  "Neo4j",
  "pgvector",
  "DMN / Drools",
  "Z3",
  "LangGraph",
  "Docling",
  "MCP / APIs",
];
