/**
 * The showcase's content as data: the tour's chapters. Ten engineering
 * questions, each walked step by step on a running surface, with the command
 * and MCP tool that answer it without a browser and the source that
 * implements it; then what an operator does from a terminal, command by
 * command. The guide renders it, `docs/showcase/coverage.md` is generated
 * from it, and its tests check that every path it names exists.
 */

/** The running surfaces, by key: each is a process the launcher starts. */
export const SURFACES = {
  guide: { title: "Showcase guide", port: 4300, what: "This guide: the tour, live identity comparison, outages and the workflow walk." },
  demo: { title: "Runtime demo", port: 4000, what: "The Air Force and hospital domains over in-memory, mock REST and (optionally) PostgreSQL sources, as each identity, with both policy engines." },
  studioAirforce: { title: "Studio · Air Force", port: 4400, what: "The semantic workbench over the Air Force domain: model, graph, explanations, impact, queries and Actions." },
  studioColdChain: { title: "Studio · Cold Chain", port: 4401, what: "The workbench over the cold chain and the recall exchange, four systems, with both applications in its graph." },
  coldChain: { title: "Cold Chain Command", port: 4700, what: "The compiled 4.0 reference application over a shipment tracker, a sensor hub and a pharmacy inventory." },
  recall: { title: "Recall Response", port: 4710, what: "The application Claude Code built in the showcase's challenge, over those three and an industry recall exchange." }
} as const;
export type SurfaceKey = keyof typeof SURFACES;

/** The independent services, on fixed ports so an outage and a reset find them where they were. Plain Node, no TypeSystem code. */
export const SERVICES = {
  "shipment-tracker": { port: 4801, env: "TYPESYS_COLDCHAIN_TRACKER_URL", system: "Shipment tracker", auth: "API key" },
  "sensor-hub": { port: 4802, env: "TYPESYS_COLDCHAIN_SENSORS_URL", system: "Sensor hub", auth: "OAuth 2.0 client credentials" },
  "pharmacy-inventory": { port: 4803, env: "TYPESYS_COLDCHAIN_INVENTORY_URL", system: "Pharmacy inventory", auth: "API key, read-only or operations" },
  "recall-exchange": { port: 4804, env: "TYPESYS_COLDCHAIN_RECALLS_URL", system: "Recall exchange", auth: "HTTP Basic" }
} as const;
export type ServiceKey = keyof typeof SERVICES;

/** The OpenAI-compatible stand-in the showcase serves on loopback, so a real provider path runs offline. Labelled simulated everywhere. */
export const SIMULATED_LLM = { port: 4790, config: "examples/apps/cold-chain/llm/simulated.json" } as const;

export interface SurfaceLink {
  readonly surface: SurfaceKey;
  /** Path, query and hash on that surface. */
  readonly path: string;
  readonly label: string;
}

/** One thing a first-time visitor does, in order: what to do and what to look for, and where, if it happens on a surface. */
export interface Step {
  readonly text: string;
  readonly link?: SurfaceLink;
}

export interface Question {
  readonly id: string;
  /** The chapter's name in the tour. */
  readonly title: string;
  readonly question: string;
  /** What the surfaces show, and what to look for. */
  readonly answer: string;
  /** The tour through it, each step opening the surface it happens on already signed in as the right person. */
  readonly steps: readonly Step[];
  /** A panel of the guide that answers it live. */
  readonly live?: "systems" | "compare" | "outage" | "workflow" | "models";
  /** The same answer from a terminal, run from the repository root. */
  readonly cli: readonly string[];
  /** The same answer over MCP: the server and its tools. */
  readonly mcp: readonly { readonly server: string; readonly tools: readonly string[] }[];
  /** Where it is implemented and decided. */
  readonly sources: readonly string[];
  /** What it does not show, said plainly. */
  readonly limits?: string;
}

/**
 * Something an operator does from a terminal that has no page to show it on:
 * the commands, in order, each run from the repository root. Every command
 * here was run as written.
 */
export interface Operation {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  /** What it needs beyond `npm install && npm run build`. */
  readonly needs: string;
  readonly steps: readonly (Step & { readonly run?: readonly string[] })[];
  readonly sources: readonly string[];
  readonly limits?: string;
}

const CC = "examples/apps/cold-chain";
const RR = "examples/apps/recall-response";
const RUNTIME_MCP = "runtime MCP (`typesys-runtime` in .mcp.json, or `npm run mcp:http`; the Air Force domain)";
const APP_MCP = "application MCP (`typesys-app` in .mcp.json)";
const PG = "postgres://<user>@localhost:5432/<database>";

export const QUESTIONS: readonly Question[] = [
  {
    id: "systems",
    title: "Connected systems",
    question: "What systems are connected?",
    answer:
      "Four independent services with four authentication schemes and no shared vocabulary, behind one runtime. Studio's graph as quality assurance (who may inspect) shows each source, the Types it serves and the policies over them; the guide shows whether each service is up right now.",
    steps: [
      { text: "Look at Right now, below: four services, each its own process with its own data and its own way of signing in. Stop one there and every surface that reads it sees the outage." },
      { text: "Open Studio over the cold chain as quality assurance. The graph's overview shows each source, the Types it serves, both applications and the policies over them.", link: { surface: "studioColdChain", path: "/#tab=graph&as=QA", label: "Sources in the governed graph, as QA" } },
      { text: "Type recall in Find a node and pick app recall-response: its neighbourhood is what the application reads and the Actions its flow runs." },
      { text: "Compare the Air Force domain: the same runtime over in-memory and mock REST sources, as the maintenance lead.", link: { surface: "studioAirforce", path: "/#tab=graph&as=Lead", label: "The Air Force sources, as the maintenance lead" } }
    ],
    live: "systems",
    cli: [`npx typesys app inspect ${RR} --as qa`, `npx typesys app graph ${RR} --as qa --view overview`],
    mcp: [{ server: RUNTIME_MCP, tools: ["typesys_inspect", "typesys_graph"] }],
    sources: ["packages/cold-chain/src/adapters.ts", "packages/cold-chain/src/recalls.ts", "examples/services"]
  },
  {
    id: "objects",
    title: "Objects and capabilities",
    question: "What business objects and capabilities do they represent?",
    answer:
      "Types with fields, relationships and Actions, described as the caller is told of them. A Recall is the exchange's notice; a Lot is the inventory's; HoldLotsForRecall and FileRecallResponse are Actions that require an approved workflow step (ADR-0096). The task context is what Claude Code reads before writing an application.",
    steps: [
      { text: "Open the Recall Type as the logistics coordinator: its fields, the relationships it has to lots and shipments, and the Actions over it, as she is told of them.", link: { surface: "studioColdChain", path: "/#tab=model&as=Logistics&type=coldchain.Recall", label: "The Recall Type, as the coordinator" } },
      { text: "Write a task in Describe a task, for example lots affected by a recall: discovery ranks the Types and Actions that matter for it." },
      { text: "Open an aircraft in the runtime demo as the maintainer: its values, the relationships you can follow, and the Actions offered to her.", link: { surface: "demo", path: "/#tab=explorer&as=maintainer&type=airforce.Aircraft&id=AF86-0147", label: "An aircraft, its relationships and Actions" } }
    ],
    cli: [`npx typesys app context ${RR} --as logistics --max-tokens 3000`, "npx typesys app catalog"],
    mcp: [
      { server: APP_MCP, tools: ["typesys_app_context", "typesys_app_catalog"] },
      { server: RUNTIME_MCP, tools: ["typesys_discover", "typesys_describe_type", "typesys_list_actions"] }
    ],
    sources: ["packages/cold-chain/src/model.ts", "packages/cold-chain/src/recalls.ts", "packages/devkit/src/context.ts"]
  },
  {
    id: "relationships",
    title: "Relationships across systems",
    question: "How are objects related across systems?",
    answer:
      "A shipment in the tracker has lots in the inventory and readings in the sensor hub; relationships cross sources and are resolved in place. The Cold Chain shipment page joins all three; the links probe says which relationships resolve, and which dangle, as a caller.",
    steps: [
      { text: "Open shipment SH-1042 as quality assurance: the shipment from the tracker, its temperature from the sensor hub and its lots from the inventory, on one page.", link: { surface: "coldChain", path: "/shipments/SH-1042?as=qa", label: "One shipment across three systems, as QA" } },
      { text: "Click a lot in Lots on board. Why you see this, beside it, now explains that lot: the inventory record it came from, and what is withheld from you." },
      { text: "Open the Shipment's neighbourhood in Studio's graph: the relationships, the systems they cross and the policies on each side.", link: { surface: "studioColdChain", path: "/#tab=graph&as=QA&node=type:coldchain.Shipment", label: "The Shipment's neighbourhood in the graph" } }
    ],
    cli: [`npx typesys app links ${CC} --as qa --cross-source`],
    mcp: [{ server: RUNTIME_MCP, tools: ["typesys_get_relationship", "typesys_graph"] }],
    sources: ["packages/cold-chain/src/model.ts", "docs/adr/0094-links-across-systems-are-resolved-in-place-and-probed.md"]
  },
  {
    id: "identity",
    title: "Identity and policy",
    question: "What can each identity see and do?",
    answer:
      "The same read as six people. Quality assurance reads the embargoed notice and its health hazard; the coordinator and auditor are refused it and read public notices without the hazard; a carrier is refused every notice; someone not signed in sees nothing. Lot unit cost is CONFIDENTIAL, released only to a subject cleared for it. Every application page says why: the decision, each value withheld and the control that withheld it.",
    steps: [
      { text: "Below, pick the embargoed notice and press Read as everyone: one row per person, with the fields each got or the reason each was refused." },
      { text: "Open the public notice RCL-26-0412 as the coordinator. Health hazard shows Withheld, and Why you see this says its classification is above her clearance.", link: { surface: "recall", path: "/notices/RCL-26-0412?as=logistics", label: "A public notice, as the coordinator" } },
      { text: "Press QA at the top right. The same page now shows the hazard, and Recent decisions lists what the audit log holds about Dr. Raman and this notice: an inspector is shown it." },
      { text: "Open the embargoed notice RCL-26-0388 as the coordinator: refused, and the panel gives the policy's own reason.", link: { surface: "recall", path: "/notices/RCL-26-0388?as=logistics", label: "The embargoed notice, as the coordinator" } },
      { text: "As quality assurance in Studio, explain the coordinator's refusal: an inspector may explain someone else's access, with the policy and rule that decided.", link: { surface: "studioColdChain", path: "/#tab=explain&as=QA&type=coldchain.Recall&id=RCL-26-0388&for=user-logistics-1", label: "Why the coordinator is refused the embargoed notice" } },
      { text: "The runtime demo's Security tab is opened here on Cedar instead of the built-in ABAC engine; the switch is in the header. Press Run parity check: every read path as every identity on both engines, compared. Row-level rules, classification, encryption at rest and high assurance are on the same tab.", link: { surface: "demo", path: "/#tab=security&as=viewer&engine=cedar", label: "Two policy engines, row and field security" } }
    ],
    live: "compare",
    cli: [`npx typesys app why ${RR} --as qa --for logistics --read coldchain.Recall/RCL-26-0388`, `npx typesys app why ${CC} --as qa --for logistics --read coldchain.Lot/L-7731`],
    mcp: [{ server: RUNTIME_MCP, tools: ["typesys_explain", "typesys_get_object"] }],
    sources: ["packages/cold-chain/src/recalls.ts", "packages/core/src/runtime/runtime.ts", "packages/ui/src/components/explain.tsx", "docs/adr/0089-an-explanation-is-the-runtimes-own-decision-replayed.md"],
    limits:
      "Identities are demonstration tokens (ADR-0050); a deployment resolves them with @typesys/auth-oidc. Classification here is a demonstration scheme, not an accredited marking system."
  },
  {
    id: "provenance",
    title: "Where values come from",
    question: "Where does the information originate?",
    answer:
      "Every value carries the system, record, field and time it came from; a computed value lists its inputs. Detail panels show it per field, and Why you see this groups every value returned to you by the system and record behind it.",
    steps: [
      { text: "Open excursion EX-301 as quality assurance. Where the peak came from names the sensor hub record and field behind the 11.4 °C peak.", link: { surface: "coldChain", path: "/excursions/EX-301?as=qa", label: "Where an excursion's peak came from" } },
      { text: "Scroll to Why you see this: Where it came from lists every value you were returned, by system and record." },
      { text: "Open a notice and click source beside any field: the exchange's record, its field and when it was read.", link: { surface: "recall", path: "/notices/RCL-26-0412?as=qa", label: "A notice, field by field, with provenance" } },
      { text: "In the runtime demo, keep Show sources on: needsAttention is computed, and lists the two sources it was derived from.", link: { surface: "demo", path: "/#tab=explorer&as=maintainer&type=airforce.Aircraft&id=AF86-0147", label: "needsAttention and its inputs" } }
    ],
    cli: [`npx typesys app inspect ${RR} --as qa --type coldchain.Recall`],
    mcp: [{ server: RUNTIME_MCP, tools: ["typesys_get_provenance"] }],
    sources: ["packages/core/src/model/provenance.ts", "packages/adapter-http/src/http-adapter.ts", "packages/ui/src/components/explain.tsx"]
  },
  {
    id: "consumers",
    title: "Applications, agents and models",
    question: "How can applications and Claude Code use these capabilities?",
    answer:
      "Applications call the governed API through the typed SDK, or are compiled from app.json (4.0). Claude Code, the coding agent, uses the same model through the CLI and the MCP tools in .mcp.json, and is told only what its caller may see. That is development-time use. Separately, at run time, an application's ai step asks a configured model (@typesys/llm), and the runtime decides what that model's audience may receive. The two never share credentials or configuration.",
    steps: [
      { text: "Open Recall Response as quality assurance: every page, flow and check is compiled from one app.json, and nothing generated is edited by hand.", link: { surface: "recall", path: "/?as=qa", label: "An application compiled from app.json" } },
      { text: "Build a query in Studio as the coordinator: it is validated against what she may read, and the plan and the SDK code that builds it are shown.", link: { surface: "studioColdChain", path: "/#tab=query&as=Logistics&type=coldchain.Recall", label: "A query, its plan and the SDK code" } },
      { text: "Run queries and aggregates in the runtime demo's Query tab, inside the limits the runtime enforces.", link: { surface: "demo", path: "/#tab=query&as=maintainer", label: "Queries and aggregates" } },
      { text: "Call the runtime's MCP tools from the MCP Console: a real MCP client and server on the same runtime, with the selected identity's token on every call.", link: { surface: "demo", path: "/#tab=mcp&as=maintainer", label: "The runtime over MCP" } },
      { text: "Below, see which model Cold Chain's stability assessment uses. Here it is the simulated endpoint, labelled as such everywhere." }
    ],
    live: "models",
    cli: [`npx typesys app check ${RR}`, `npx typesys app compile ${RR}`, `npx typesys app verify ${RR}`, "npm run showcase -- models"],
    mcp: [
      { server: APP_MCP, tools: ["typesys_app_context", "typesys_app_check", "typesys_app_compile", "typesys_app_verify"] },
      { server: RUNTIME_MCP, tools: ["typesys_query", "typesys_preview_action", "typesys_invoke_action", "typesys_compile_context"] }
    ],
    sources: [`${RR}/app.json`, "packages/compiler/src/mcp.ts", "packages/mcp-server/src/tools.ts", "packages/llm/src/config.ts", "docs/showcase/models.md"]
  },
  {
    id: "workflow",
    title: "Governed workflows",
    question: "How does a governed workflow operate?",
    answer:
      "The recall response: the coordinator asks; the run reads the notice, checks it is answerable, finds our lots and shipments across three systems and waits on quality assurance. The coordinator cannot sign off, nor can a pharmacist sign off their own request. Only after a sign-off are the lots quarantined and the response filed, and a failed filing releases the lots. Calling the Actions directly is refused (ADR-0096).",
    steps: [
      { text: "Press Run the recall response, below: the whole run through the API as each person in turn, the refused attempts included." },
      { text: "Or by hand: press Reset everything in Failure first if the walk has run, then open RCL-26-0412 as the coordinator and press Ask to respond.", link: { surface: "recall", path: "/notices/RCL-26-0412?as=logistics", label: "Ask to respond, as the coordinator" } },
      { text: "Open the notices as quality assurance: the request waits under Waiting on your sign-off. Approve it, then reopen the notice: Response on file shows the lots quarantined, the doses and who signed off.", link: { surface: "recall", path: "/?as=qa", label: "Sign it off, as quality assurance" } },
      { text: "Preview an Action before running it in Studio's Actions tab: what it would do, and what refuses it without an approved step.", link: { surface: "studioColdChain", path: "/#tab=actions&as=QA", label: "Preview an Action" } },
      { text: "Cold Chain's disposition adds a model's assessment that nothing acts on without a person's approval.", link: { surface: "coldChain", path: "/excursions/EX-301?as=logistics", label: "A disposition with a model's assessment" } }
    ],
    live: "workflow",
    cli: [`npx typesys app why ${RR} --as logistics --invoke HoldLotsForRecall --input '{"recallId":"RCL-26-0412","lotIds":["L-7701"]}'`],
    mcp: [{ server: RUNTIME_MCP, tools: ["typesys_preview_action"] }],
    sources: [`${RR}/app.json`, "packages/workflow/src/engine.ts", "docs/adr/0096-an-action-can-require-an-approved-workflow-step.md", "docs/adr/0097-a-workflow-run-can-be-about-an-object.md"]
  },
  {
    id: "failure",
    title: "When a source fails",
    question: "What happens when a source system fails?",
    answer:
      "Stop the pharmacy inventory from the guide. A shipment still reads from the tracker and the sensor hub; its lots, and the sites the inventory holds, answer 503 and the page says the service could not answer, never shows an empty list. A recall run fails at the read it could not make, before anything is held. Start it again and the same pages recover.",
    steps: [
      { text: "Press Stop the pharmacy inventory, below. The table shows which reads still answer and which say the service could not be reached." },
      { text: "Open SH-1042: the tracker's and the sensor hub's values are all there, and Lots on board says the service could not answer.", link: { surface: "coldChain", path: "/shipments/SH-1042?as=qa", label: "A shipment with one system down" } },
      { text: "Press Start it again and reload the shipment: the lots are back." },
      { text: "The runtime demo's Guardrails tab lists the call timeout, retries and circuit breaker in force, fires a burst of reads at the rate limit, bounds concurrency and refuses queries past their limits, each scenario checked against what the design says.", link: { surface: "demo", path: "/#tab=guardrails&as=maintainer", label: "Resilience, rate limits and query guards" } }
    ],
    live: "outage",
    cli: [`npx typesys app links ${CC} --as qa --cross-source`],
    mcp: [{ server: RUNTIME_MCP, tools: ["typesys_get_relationship"] }],
    sources: ["packages/core/src/runtime/runtime.ts", "docs/adr/0072-independent-services-behind-one-governed-contract.md"]
  },
  {
    id: "evolve",
    title: "Change and its impact",
    question: "What changes when a semantic definition or policy evolves?",
    answer:
      "Record a baseline, change the model, compare. In the challenge, removing the embargo condition from the recall read policy was reported as a governance change and 28 new exposures: every field of the embargoed notice now returned to the coordinator and the auditor. The command exits 1, and names the checks to run.",
    steps: [
      { text: "Open Studio's Impact tab as quality assurance and press Record a baseline now: the model and how each caller's reads are decided, without values.", link: { surface: "studioColdChain", path: "/#tab=impact&as=QA", label: "Impact in Studio" } },
      { text: "Press Compare with the model now. With nothing changed, nothing is reported; after a change, each new exposure or lost read is listed by caller." },
      { text: "See a real change measured from a terminal: npm run impact:demo releases readinessStatus to every Air Force reader and reports one new exposure, the parts it reaches and the check to run, then exits 1. Record and compare the same way in the Air Force Studio.", link: { surface: "studioAirforce", path: "/#tab=impact&as=Lead", label: "Impact in the Air Force Studio" } }
    ],
    cli: ["npm run impact:demo", `npx typesys app impact ${RR} --as qa --record baseline.json`, `npx typesys app impact ${RR} --as qa --against baseline.json`, `npx typesys app diff ${RR} --against <previous app.json>`],
    mcp: [
      { server: RUNTIME_MCP, tools: ["typesys_impact"] },
      { server: APP_MCP, tools: ["typesys_app_diff"] }
    ],
    sources: ["packages/devkit/src/impact.ts", "docs/evidence/showcase-challenge/transcript/07-evolve.txt", "docs/adr/0099-impact-probes-the-objects-an-applications-checks-name.md"]
  },
  {
    id: "regressions",
    title: "Regressions and security",
    question: "How does TypeSystem identify regressions and security consequences?",
    answer:
      "At every layer. The checker refuses a flow that invokes an approval-required Action without an approval, or an AI step's output reaching an Action unreviewed. Acceptance checks run as each caller through the API and in a browser. Impact compares decisions before and after. Hidden checks written before any code scored all three challenge runs. Mutation testing proves the tests catch planted defects.",
    steps: [
      { text: "From a terminal, verify Cold Chain Command: it is compiled and built, then its 21 acceptance checks run as each caller, through the API and in Chromium, the in-app explanations among them." },
      { text: "Exposures and lost reads are what Studio's impact view reports after a change.", link: { surface: "studioColdChain", path: "/#tab=impact&as=QA", label: "Exposures in Studio's impact view" } }
    ],
    cli: [`npx typesys app verify ${CC}`, `npx typesys app verify ${RR}`, `node packages/evaluation/dist/bin.js score --task recall-response --arm agent-with --dir ${RR} --source agent --producer you`, "npm run mutation"],
    limits: "The mutation suite runs for more than half an hour, so it is started by hand (locally, or as a manual workflow), never on a pull request. The hidden checks did not separate the three challenge runs: all scored 16 of 16.",
    mcp: [{ server: APP_MCP, tools: ["typesys_app_check", "typesys_app_verify"] }],
    sources: ["packages/workflow/src/validate.ts", "packages/compiler/src/check.ts", "packages/evaluation/hidden/recall-response.mjs", "docs/evidence/showcase-challenge/README.md"]
  }
];

/** What an operator does from a terminal: no page shows it, so the tour gives the commands. */
export const OPERATIONS: readonly Operation[] = [
  {
    id: "audit",
    title: "Prove the audit trail",
    summary:
      "Every audit row is a link in a hash chain, and each writer signs its chain's head with Ed25519 every N rows, every T seconds and on shutdown (ADR-0105). Verification catches a changed, deleted or reordered row, a chain cut short and a bad signature.",
    needs: "PostgreSQL. The showcase keeps its audit log in memory, so the chain is shown against a database.",
    steps: [
      { text: "Run the whole loop: serve, restart, verify, rewrite one refusal as an allow with the table owner's credentials, and verify again. The second verify fails, naming the row.", run: [`DATABASE_URL=${PG} npm run audit:demo`] },
      { text: "For your own deployment: make a signing key pair, which prints the state.audit entries to paste.", run: ["npx typesys audit keygen --key-id audit-1 --out-dir ."] },
      { text: "Verify every chain, row and signature a deployment wrote; export the trail and verify the file offline; prune rows past the retention, up to a signed checkpoint.", run: ["npx typesys audit verify deployments/airforce-durable.deployment.json", "npx typesys audit export deployments/airforce-durable.deployment.json --out trail.jsonl", "npx typesys audit verify --file trail.jsonl deployments/airforce-durable.deployment.json", "npx typesys audit prune deployments/airforce-durable.deployment.json"] }
    ],
    sources: ["packages/host/src/audit-cli.ts", "scripts/audit-demo.ts", "docs/adr/0105-the-audit-trail-can-be-verified.md"],
    limits: "Someone who holds both the database and the signing key can rewrite history; anchoring checkpoints outside the database is the next step (docs/PRODUCTION-READINESS.md, item 9)."
  },
  {
    id: "deploy",
    title: "Build, test and upgrade a deployment",
    summary:
      "A deployment is one JSON document: packs, sources, policies, identity and state. The host builds it, runs its policy tests as each persona, and checks an upgrade before it rolls by probing real objects as every persona, old against new.",
    needs: "Nothing more for the Air Force deployment, which keeps its state in memory.",
    steps: [
      { text: "Build the deployment and print its build id.", run: ["npx typesys deploy build deployments/airforce.deployment.json"] },
      { text: "Run its policy tests: what each persona may see and do.", run: ["npx typesys deploy test deployments/airforce.deployment.json"] },
      { text: "Check an upgrade that releases maintenance status to viewers. It is blocked, exit 1, with every read it would widen listed.", run: ["npx typesys deploy check deployments/airforce.deployment.json examples/upgrades/airforce-viewers-read-maintenance.deployment.json --packs-dir packs"] },
      { text: "Serve it on this machine, rebuilt on change, with tokens and a first call printed.", run: ["npx typesys dev deployments/airforce.deployment.json"] }
    ],
    sources: ["packages/host/src/cli.ts", "packages/host/src/check.ts", "deployments/airforce.deployment.json", "examples/upgrades/airforce-viewers-read-maintenance.deployment.json"]
  },
  {
    id: "oidc",
    title: "Sign in through your identity provider",
    summary:
      "Promoting a development deployment makes it shared: people sign in through your OpenID Connect provider, its audit trail is signed and kept in Postgres, and MCP clients find the provider through /.well-known/oauth-protected-resource (RFC 9728).",
    needs: "A Postgres schema to onboard (SHOP_URL) and one for state (TYPESYS_STATE_URL); a provider's issuer and audience for real sign-in.",
    steps: [
      { text: "Onboard a database schema into a development deployment, with its policy tests.", run: ["npx typesys init shop --from postgres SHOP_URL --schema public"] },
      { text: "Promote it: the shared document signs people in through the provider and writes a new audit signing key, whose private half is git-ignored.", run: ["npx typesys deploy promote shop/shop.deployment.json --issuer https://login.example.com --audience api://shop --roles-claim groups"] },
      { text: "Check what promoting changed, create the audit tables and build.", run: ["npx typesys deploy check shop/shop.deployment.json shop/shop.shared.deployment.json", "npx typesys migrate shop/shop.shared.deployment.json", "npx typesys deploy build shop/shop.shared.deployment.json"] },
      { text: "Write the files that run it: Docker Compose, or Kubernetes with --target k8s.", run: ["npx typesys deploy package shop/shop.shared.deployment.json --target compose --out deploy --host shop.example.com"] }
    ],
    sources: ["packages/host/src/promote.ts", "packages/host/src/package.ts", "packages/auth-oidc/src", "docs/how-to/operate-a-deployment.md"],
    limits: "The showcase signs in with demonstration tokens. Sign-in through a real provider needs that provider; docs/how-to/operate-a-deployment.md covers Entra ID, Okta and Keycloak."
  },
  {
    id: "keys",
    title: "Encrypt fields, with keys in a KMS",
    summary:
      "A sensitive field is ciphertext in its store, bound to its record, while every consumer reads plaintext through the runtime (ADR-0033). In production only wrapped data keys sit in configuration and a KMS unwraps them (ADR-0037).",
    needs: "Nothing for the local proof. AWS KMS, or your own KeyEncryptionKey, for production.",
    steps: [
      { text: "See it live: the hospital store holds patient data only as AES-256-GCM ciphertext, and the runtime reads plaintext. Try Tamper with a stored ciphertext and Swap a ciphertext between records.", link: { surface: "demo", path: "/#tab=security&as=admin", label: "Encryption at rest in the runtime demo" } },
      { text: "Make a development key for TYPESYS_ENCRYPTION_KEYS, as id:base64.", run: ["echo \"k1:$(openssl rand -base64 32)\""] },
      { text: "Run the KMS tests: startup fails without the KMS, revoking the key mid-lease stops reads, and service recovers.", run: ["npx vitest run packages/encryption/test/wrapped-keys.test.ts"] }
    ],
    sources: ["packages/encryption/src", "packages/kms-aws/src", "docs/how-to/encrypt-fields.md", "docs/adr/0037-kms-backed-key-provider.md"],
    limits: "Nothing here calls AWS. The KMS behaviour is shown with a stand-in key-encryption key; @typesys/kms-aws needs an AWS account to run against."
  },
  {
    id: "packs",
    title: "Ship a domain pack",
    summary: "A pack is a signed, versioned domain: Types, the rules and sources a deployment must supply, and a digest. Inspection, verification, signing and upgrade checks all run offline (ADR-0059, ADR-0069).",
    needs: "openssl for a signing key.",
    steps: [
      { text: "See what a pack contains and what a deployment must supply; check its digest.", run: ["npx typesys pack inspect packs/coldchain-1.0.0.typesys-pack.json", "npx typesys pack verify packs/coldchain-1.0.0.typesys-pack.json"] },
      { text: "Make an Ed25519 release key, sign the pack, and verify the signature against the key you trust.", run: ["openssl genpkey -algorithm ed25519 -out release.pem && openssl pkey -in release.pem -pubout -out release.pub", "npx typesys pack sign packs/coldchain-1.0.0.typesys-pack.json --key-id coldchain-release --private-key release.pem --out coldchain.signed.json", "npx typesys pack verify coldchain.signed.json --trust coldchain-release=release.pub"] }
    ],
    sources: ["packages/packs/src", "packs/README.md", "docs/how-to/ship-a-domain-pack.md"]
  },
  {
    id: "onboard",
    title: "Onboard a new source",
    summary: "A governed model is proposed from a source's own metadata, every element citing its evidence, and kept apart from the approved definition until a person reviews it. The recall exchange was onboarded this way, from its OpenAPI document.",
    needs: "PostgreSQL. The demonstration drops and recreates schema mx in it.",
    steps: [
      { text: "Collect evidence from a database's catalog and a service's OpenAPI document, propose a model, apply an expert's review, install what was approved and read it through the runtime. Then the source changes and onboarding runs again: only the change is asked about.", run: [`DATABASE_URL=${PG} npm run onboard:demo`] },
      { text: "The challenge's stage A shows the same for an HTTP service: the proposal, the review and the check against the running exchange." }
    ],
    sources: ["packages/onboard/src", "scripts/onboard-demo.ts", "docs/how-to/onboard-a-source.md", "docs/evidence/showcase-challenge/transcript/01-discover.txt"]
  },
  {
    id: "engineer",
    title: "Draft an application from words",
    summary: "A mission is drafted from a brief, scaffolded and verified against acceptance checks as each caller. The drafting model sees only what its audience may read.",
    needs: "Nothing more: the demonstration replays a recorded model.",
    steps: [{ text: "Draft a mission from a brief, with one round of feedback, and verify it: 10 checks.", run: ["npm run draft:demo"] }],
    sources: ["packages/engineer/src", "scripts/draft-demo.ts", "docs/how-to/draft-a-mission-from-words.md"],
    limits: "The recorded model replays a coding agent's answers; drafting with a live model needs a configured provider (--model and --llm-config)."
  }
];

/** The lifecycle the challenge walks, stage by stage, with its evidence. */
export const STAGES: readonly { readonly id: string; readonly title: string; readonly what: string; readonly evidence: string }[] = [
  { id: "A", title: "Discover and connect", what: "Onboard the recall exchange from its OpenAPI document: a proposal citing evidence, kept apart from the approved definition, then checked against the live service.", evidence: "docs/evidence/showcase-challenge/transcript/01-discover.txt" },
  { id: "B", title: "Understand", what: "Read the model as the coordinator: the task context, what each caller may do and why.", evidence: "docs/evidence/showcase-challenge/transcript/03-understand.txt" },
  { id: "C", title: "Build", what: "Write app.json, check, compile, build: the flow, two pages and 22 acceptance checks.", evidence: "docs/evidence/showcase-challenge/transcript/04-build.txt" },
  { id: "D", title: "Operate", what: "Verify as every caller, in the API and a browser; then score against the 16 hidden checks.", evidence: "docs/evidence/showcase-challenge/transcript/05-verify.txt" },
  { id: "E", title: "Evolve", what: "Remove the embargo condition, measure the impact, fix it.", evidence: "docs/evidence/showcase-challenge/transcript/07-evolve.txt" },
  { id: "F", title: "Verify", what: "Hidden checks, the comparison with and without TypeSystem's tools, and what it does not show.", evidence: "docs/evidence/showcase-challenge/README.md" }
];

/** Which demonstration shows each capability. Generated into docs/showcase/coverage.md. */
export const COVERAGE: readonly { readonly feature: string; readonly shownBy: readonly string[]; readonly chapter: string }[] = [
  { feature: "Sources over HTTP: API key, OAuth client credentials, Basic, cursor and numbered paging, envelopes", shownBy: ["Cold Chain Command", "Recall Response", "Studio · Cold Chain"], chapter: "systems" },
  { feature: "Sources in memory, mock REST and PostgreSQL", shownBy: ["Runtime demo (PostgreSQL with DATABASE_URL)"], chapter: "systems" },
  { feature: "Types, relationships and Actions described as the caller is told", shownBy: ["Studio model tab", "typesys app context", "MCP typesys_discover"], chapter: "objects" },
  { feature: "Cross-source relationships resolved in place, and probed", shownBy: ["Cold Chain shipment page", "typesys app links"], chapter: "relationships" },
  { feature: "Object, row and field policy; classification by clearance", shownBy: ["Guide identity comparison", "Recall Response as each person", "Runtime demo security tab"], chapter: "identity" },
  { feature: "Explanations of any decision, for an inspector", shownBy: ["Studio explain tab", "typesys app why"], chapter: "identity" },
  { feature: "Per-value provenance and computed values", shownBy: ["Detail panels with provenance", "Runtime demo explorer"], chapter: "provenance" },
  { feature: "Typed SDK, REST API and the compiled application (4.0)", shownBy: ["Recall Response", "Cold Chain Command", "Studio query tab"], chapter: "consumers" },
  { feature: "Claude Code through the CLI and MCP (development time)", shownBy: [".mcp.json", "the recall challenge's transcripts"], chapter: "consumers" },
  { feature: "Runtime models: providers, audiences, release (@typesys/llm)", shownBy: ["Cold Chain assessment", "npm run showcase -- models", "examples/apps/cold-chain/llm/"], chapter: "consumers" },
  { feature: "Governed workflows: approvals, no self-approval, compensation", shownBy: ["Recall Response", "Cold Chain disposition", "Guide workflow walk"], chapter: "workflow" },
  { feature: "Actions that require an approved workflow step (ADR-0096)", shownBy: ["Guide workflow walk", "typesys app why --invoke"], chapter: "workflow" },
  { feature: "Previews before an Action, and append-only audit", shownBy: ["Studio actions tab", "Runtime demo"], chapter: "workflow" },
  { feature: "Partial answers when a source fails; timeouts, retries, circuit breaker", shownBy: ["Guide outage toggle", "Runtime demo guardrails tab"], chapter: "failure" },
  { feature: "Change impact, predicted and observed", shownBy: ["typesys app impact", "Studio impact tab"], chapter: "evolve" },
  { feature: "Checker, acceptance checks, hidden checks, mutation testing", shownBy: ["typesys app verify", "packages/evaluation", "npm run mutation"], chapter: "regressions" },
  { feature: "Why you see this: the decision, each value withheld and why, its sources and the audit log, inside each application (ADR-0089)", shownBy: ["Cold Chain shipment and excursion pages", "Recall Response notice page"], chapter: "identity" },
  { feature: "Two policy engines, the built-in ABAC and Cedar, with a parity check", shownBy: ["Runtime demo security tab"], chapter: "identity" },
  { feature: "Queries and aggregates within enforced limits", shownBy: ["Runtime demo query tab", "Studio query tab"], chapter: "consumers" },
  { feature: "The runtime over MCP, as the signed-in identity", shownBy: ["Runtime demo MCP console", ".mcp.json"], chapter: "consumers" },
  { feature: "Rate limits and concurrency bounds", shownBy: ["Runtime demo guardrails tab"], chapter: "failure" },
  { feature: "A verifiable audit trail: hash chains and signed checkpoints (ADR-0105)", shownBy: ["npm run audit:demo", "typesys audit verify"], chapter: "audit" },
  { feature: "Deployments as data: build, policy tests, upgrade checks", shownBy: ["typesys deploy build, test and check"], chapter: "deploy" },
  { feature: "Sign-in through an OpenID Connect provider; promote and package a deployment", shownBy: ["typesys deploy promote", "typesys deploy package"], chapter: "oidc" },
  { feature: "Field encryption at rest, with keys wrapped by a KMS", shownBy: ["Runtime demo security tab", "packages/encryption tests"], chapter: "keys" },
  { feature: "Signed, versioned domain packs", shownBy: ["typesys pack inspect, sign and verify"], chapter: "packs" },
  { feature: "Onboarding a new source from its metadata", shownBy: ["The challenge, stage A", "npm run onboard:demo"], chapter: "onboard" },
  { feature: "Drafting a mission from words", shownBy: ["npm run draft:demo"], chapter: "engineer" }
];
