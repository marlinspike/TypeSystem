# Showcase coverage

Generated from `packages/showcase/src/catalog.ts` by `npm run showcase -- coverage`. A test fails when this file and the catalog disagree.

## Capabilities and where each is shown

| Capability | Shown by | Chapter |
| --- | --- | --- |
| Sources over HTTP: API key, OAuth client credentials, Basic, cursor and numbered paging, envelopes | Cold Chain Command; Recall Response; Studio · Cold Chain | Connected systems |
| Sources in memory, mock REST and PostgreSQL | Runtime demo (PostgreSQL with DATABASE_URL) | Connected systems |
| Types, relationships and Actions described as the caller is told | Studio model tab; typesys app context; MCP typesys_discover | Objects and capabilities |
| Cross-source relationships resolved in place, and probed | Cold Chain shipment page; typesys app links | Relationships across systems |
| Object, row and field policy; classification by clearance | Guide identity comparison; Recall Response as each person; Runtime demo security tab | Identity and policy |
| Explanations of any decision, for an inspector | Studio explain tab; typesys app why | Identity and policy |
| Per-value provenance and computed values | Detail panels with provenance; Runtime demo explorer | Where values come from |
| Typed SDK, REST API and the compiled application (4.0) | Recall Response; Cold Chain Command; Studio query tab | Applications, agents and models |
| Claude Code through the CLI and MCP (development time) | .mcp.json; the recall challenge's transcripts | Applications, agents and models |
| Runtime models: providers, audiences, release (@typesys/llm) | Cold Chain assessment; npm run showcase -- models; examples/apps/cold-chain/llm/ | Applications, agents and models |
| Governed workflows: approvals, no self-approval, compensation | Recall Response; Cold Chain disposition; Guide workflow walk | Governed workflows |
| Actions that require an approved workflow step (ADR-0096) | Guide workflow walk; typesys app why --invoke | Governed workflows |
| Previews before an Action, and append-only audit | Studio actions tab; Runtime demo | Governed workflows |
| Partial answers when a source fails; timeouts, retries, circuit breaker | Guide outage toggle; Runtime demo guardrails tab | When a source fails |
| Change impact, predicted and observed | typesys app impact; Studio impact tab | Change and its impact |
| Checker, acceptance checks, hidden checks, mutation testing | typesys app verify; packages/evaluation; npm run mutation | Regressions and security |
| Why you see this: the decision, each value withheld and why, its sources and the audit log, inside each application (ADR-0089) | Cold Chain shipment and excursion pages; Recall Response notice page | Identity and policy |
| Two policy engines, the built-in ABAC and Cedar, with a parity check | Runtime demo security tab | Identity and policy |
| Queries and aggregates within enforced limits | Runtime demo query tab; Studio query tab | Applications, agents and models |
| The runtime over MCP, as the signed-in identity | Runtime demo MCP console; .mcp.json | Applications, agents and models |
| Rate limits and concurrency bounds | Runtime demo guardrails tab | When a source fails |
| A verifiable audit trail: hash chains and signed checkpoints (ADR-0105) | npm run audit:demo; typesys audit verify | Prove the audit trail |
| Deployments as data: build, policy tests, upgrade checks | typesys deploy build, test and check | Build, test and upgrade a deployment |
| Sign-in through an OpenID Connect provider; promote and package a deployment | typesys deploy promote; typesys deploy package | Sign in through your identity provider |
| Field encryption at rest, with keys wrapped by a KMS | Runtime demo security tab; packages/encryption tests | Encrypt fields, with keys in a KMS |
| Signed, versioned domain packs | typesys pack inspect, sign and verify | Ship a domain pack |
| Onboarding a new source from its metadata | The challenge, stage A; npm run onboard:demo | Onboard a new source |
| Drafting a mission from words | npm run draft:demo | Draft an application from words |

## The tour: ten questions

### 1. Connected systems: What systems are connected?

Four independent services with four authentication schemes and no shared vocabulary, behind one runtime. Studio's graph as quality assurance (who may inspect) shows each source, the Types it serves and the policies over them; the guide shows whether each service is up right now.

1. Look at Right now, below: four services, each its own process with its own data and its own way of signing in. Stop one there and every surface that reads it sees the outage.
2. Open Studio over the cold chain as quality assurance. The graph's overview shows each source, the Types it serves, both applications and the policies over them. Open: Sources in the governed graph, as QA, Studio · Cold Chain, `http://127.0.0.1:4401/#tab=graph&as=QA`
3. Type recall in Find a node and pick app recall-response: its neighbourhood is what the application reads and the Actions its flow runs.
4. Compare the Air Force domain: the same runtime over in-memory and mock REST sources, as the maintenance lead. Open: The Air Force sources, as the maintenance lead, Studio · Air Force, `http://127.0.0.1:4400/#tab=graph&as=Lead`

- Terminal: `npx typesys app inspect examples/apps/recall-response --as qa`
- Terminal: `npx typesys app graph examples/apps/recall-response --as qa --view overview`
- MCP, runtime MCP (`typesys-runtime` in .mcp.json, or `npm run mcp:http`; the Air Force domain): `typesys_inspect`, `typesys_graph`
- Implemented in: `packages/cold-chain/src/adapters.ts`, `packages/cold-chain/src/recalls.ts`, `examples/services`

### 2. Objects and capabilities: What business objects and capabilities do they represent?

Types with fields, relationships and Actions, described as the caller is told of them. A Recall is the exchange's notice; a Lot is the inventory's; HoldLotsForRecall and FileRecallResponse are Actions that require an approved workflow step (ADR-0096). The task context is what Claude Code reads before writing an application.

1. Open the Recall Type as the logistics coordinator: its fields, the relationships it has to lots and shipments, and the Actions over it, as she is told of them. Open: The Recall Type, as the coordinator, Studio · Cold Chain, `http://127.0.0.1:4401/#tab=model&as=Logistics&type=coldchain.Recall`
2. Write a task in Describe a task, for example lots affected by a recall: discovery ranks the Types and Actions that matter for it.
3. Open an aircraft in the runtime demo as the maintainer: its values, the relationships you can follow, and the Actions offered to her. Open: An aircraft, its relationships and Actions, Runtime demo, `http://127.0.0.1:4000/#tab=explorer&as=maintainer&type=airforce.Aircraft&id=AF86-0147`

- Terminal: `npx typesys app context examples/apps/recall-response --as logistics --max-tokens 3000`
- Terminal: `npx typesys app catalog`
- MCP, application MCP (`typesys-app` in .mcp.json): `typesys_app_context`, `typesys_app_catalog`
- MCP, runtime MCP (`typesys-runtime` in .mcp.json, or `npm run mcp:http`; the Air Force domain): `typesys_discover`, `typesys_describe_type`, `typesys_list_actions`
- Implemented in: `packages/cold-chain/src/model.ts`, `packages/cold-chain/src/recalls.ts`, `packages/devkit/src/context.ts`

### 3. Relationships across systems: How are objects related across systems?

A shipment in the tracker has lots in the inventory and readings in the sensor hub; relationships cross sources and are resolved in place. The Cold Chain shipment page joins all three; the links probe says which relationships resolve, and which dangle, as a caller.

1. Open shipment SH-1042 as quality assurance: the shipment from the tracker, its temperature from the sensor hub and its lots from the inventory, on one page. Open: One shipment across three systems, as QA, Cold Chain Command, `http://127.0.0.1:4700/shipments/SH-1042?as=qa`
2. Click a lot in Lots on board. Why you see this, beside it, now explains that lot: the inventory record it came from, and what is withheld from you.
3. Open the Shipment's neighbourhood in Studio's graph: the relationships, the systems they cross and the policies on each side. Open: The Shipment's neighbourhood in the graph, Studio · Cold Chain, `http://127.0.0.1:4401/#tab=graph&as=QA&node=type:coldchain.Shipment`

- Terminal: `npx typesys app links examples/apps/cold-chain --as qa --cross-source`
- MCP, runtime MCP (`typesys-runtime` in .mcp.json, or `npm run mcp:http`; the Air Force domain): `typesys_get_relationship`, `typesys_graph`
- Implemented in: `packages/cold-chain/src/model.ts`, `docs/adr/0094-links-across-systems-are-resolved-in-place-and-probed.md`

### 4. Identity and policy: What can each identity see and do?

The same read as six people. Quality assurance reads the embargoed notice and its health hazard; the coordinator and auditor are refused it and read public notices without the hazard; a carrier is refused every notice; someone not signed in sees nothing. Lot unit cost is CONFIDENTIAL, released only to a subject cleared for it. Every application page says why: the decision, each value withheld and the control that withheld it.

1. Below, pick the embargoed notice and press Read as everyone: one row per person, with the fields each got or the reason each was refused.
2. Open the public notice RCL-26-0412 as the coordinator. Health hazard shows Withheld, and Why you see this says its classification is above her clearance. Open: A public notice, as the coordinator, Recall Response, `http://127.0.0.1:4710/notices/RCL-26-0412?as=logistics`
3. Press QA at the top right. The same page now shows the hazard, and Recent decisions lists what the audit log holds about Dr. Raman and this notice: an inspector is shown it.
4. Open the embargoed notice RCL-26-0388 as the coordinator: refused, and the panel gives the policy's own reason. Open: The embargoed notice, as the coordinator, Recall Response, `http://127.0.0.1:4710/notices/RCL-26-0388?as=logistics`
5. As quality assurance in Studio, explain the coordinator's refusal: an inspector may explain someone else's access, with the policy and rule that decided. Open: Why the coordinator is refused the embargoed notice, Studio · Cold Chain, `http://127.0.0.1:4401/#tab=explain&as=QA&type=coldchain.Recall&id=RCL-26-0388&for=user-logistics-1`
6. The runtime demo's Security tab is opened here on Cedar instead of the built-in ABAC engine; the switch is in the header. Press Run parity check: every read path as every identity on both engines, compared. Row-level rules, classification, encryption at rest and high assurance are on the same tab. Open: Two policy engines, row and field security, Runtime demo, `http://127.0.0.1:4000/#tab=security&as=viewer&engine=cedar`

- Terminal: `npx typesys app why examples/apps/recall-response --as qa --for logistics --read coldchain.Recall/RCL-26-0388`
- Terminal: `npx typesys app why examples/apps/cold-chain --as qa --for logistics --read coldchain.Lot/L-7731`
- MCP, runtime MCP (`typesys-runtime` in .mcp.json, or `npm run mcp:http`; the Air Force domain): `typesys_explain`, `typesys_get_object`
- Implemented in: `packages/cold-chain/src/recalls.ts`, `packages/core/src/runtime/runtime.ts`, `packages/ui/src/components/explain.tsx`, `docs/adr/0089-an-explanation-is-the-runtimes-own-decision-replayed.md`
- What it does not show: Identities are demonstration tokens (ADR-0050); a deployment resolves them with @typesys/auth-oidc. Classification here is a demonstration scheme, not an accredited marking system.

### 5. Where values come from: Where does the information originate?

Every value carries the system, record, field and time it came from; a computed value lists its inputs. Detail panels show it per field, and Why you see this groups every value returned to you by the system and record behind it.

1. Open excursion EX-301 as quality assurance. Where the peak came from names the sensor hub record and field behind the 11.4 °C peak. Open: Where an excursion's peak came from, Cold Chain Command, `http://127.0.0.1:4700/excursions/EX-301?as=qa`
2. Scroll to Why you see this: Where it came from lists every value you were returned, by system and record.
3. Open a notice and click source beside any field: the exchange's record, its field and when it was read. Open: A notice, field by field, with provenance, Recall Response, `http://127.0.0.1:4710/notices/RCL-26-0412?as=qa`
4. In the runtime demo, keep Show sources on: needsAttention is computed, and lists the two sources it was derived from. Open: needsAttention and its inputs, Runtime demo, `http://127.0.0.1:4000/#tab=explorer&as=maintainer&type=airforce.Aircraft&id=AF86-0147`

- Terminal: `npx typesys app inspect examples/apps/recall-response --as qa --type coldchain.Recall`
- MCP, runtime MCP (`typesys-runtime` in .mcp.json, or `npm run mcp:http`; the Air Force domain): `typesys_get_provenance`
- Implemented in: `packages/core/src/model/provenance.ts`, `packages/adapter-http/src/http-adapter.ts`, `packages/ui/src/components/explain.tsx`

### 6. Applications, agents and models: How can applications and Claude Code use these capabilities?

Applications call the governed API through the typed SDK, or are compiled from app.json (4.0). Claude Code, the coding agent, uses the same model through the CLI and the MCP tools in .mcp.json, and is told only what its caller may see. That is development-time use. Separately, at run time, an application's ai step asks a configured model (@typesys/llm), and the runtime decides what that model's audience may receive. The two never share credentials or configuration.

1. Open Recall Response as quality assurance: every page, flow and check is compiled from one app.json, and nothing generated is edited by hand. Open: An application compiled from app.json, Recall Response, `http://127.0.0.1:4710/?as=qa`
2. Build a query in Studio as the coordinator: it is validated against what she may read, and the plan and the SDK code that builds it are shown. Open: A query, its plan and the SDK code, Studio · Cold Chain, `http://127.0.0.1:4401/#tab=query&as=Logistics&type=coldchain.Recall`
3. Run queries and aggregates in the runtime demo's Query tab, inside the limits the runtime enforces. Open: Queries and aggregates, Runtime demo, `http://127.0.0.1:4000/#tab=query&as=maintainer`
4. Call the runtime's MCP tools from the MCP Console: a real MCP client and server on the same runtime, with the selected identity's token on every call. Open: The runtime over MCP, Runtime demo, `http://127.0.0.1:4000/#tab=mcp&as=maintainer`
5. Below, see which model Cold Chain's stability assessment uses. Here it is the simulated endpoint, labelled as such everywhere.

- Terminal: `npx typesys app check examples/apps/recall-response`
- Terminal: `npx typesys app compile examples/apps/recall-response`
- Terminal: `npx typesys app verify examples/apps/recall-response`
- Terminal: `npm run showcase -- models`
- MCP, application MCP (`typesys-app` in .mcp.json): `typesys_app_context`, `typesys_app_check`, `typesys_app_compile`, `typesys_app_verify`
- MCP, runtime MCP (`typesys-runtime` in .mcp.json, or `npm run mcp:http`; the Air Force domain): `typesys_query`, `typesys_preview_action`, `typesys_invoke_action`, `typesys_compile_context`
- Implemented in: `examples/apps/recall-response/app.json`, `packages/compiler/src/mcp.ts`, `packages/mcp-server/src/tools.ts`, `packages/llm/src/config.ts`, `docs/showcase/models.md`

### 7. Governed workflows: How does a governed workflow operate?

The recall response: the coordinator asks; the run reads the notice, checks it is answerable, finds our lots and shipments across three systems and waits on quality assurance. The coordinator cannot sign off, nor can a pharmacist sign off their own request. Only after a sign-off are the lots quarantined and the response filed, and a failed filing releases the lots. Calling the Actions directly is refused (ADR-0096).

1. Press Run the recall response, below: the whole run through the API as each person in turn, the refused attempts included.
2. Or by hand: press Reset everything in Failure first if the walk has run, then open RCL-26-0412 as the coordinator and press Ask to respond. Open: Ask to respond, as the coordinator, Recall Response, `http://127.0.0.1:4710/notices/RCL-26-0412?as=logistics`
3. Open the notices as quality assurance: the request waits under Waiting on your sign-off. Approve it, then reopen the notice: Response on file shows the lots quarantined, the doses and who signed off. Open: Sign it off, as quality assurance, Recall Response, `http://127.0.0.1:4710/?as=qa`
4. Preview an Action before running it in Studio's Actions tab: what it would do, and what refuses it without an approved step. Open: Preview an Action, Studio · Cold Chain, `http://127.0.0.1:4401/#tab=actions&as=QA`
5. Cold Chain's disposition adds a model's assessment that nothing acts on without a person's approval. Open: A disposition with a model's assessment, Cold Chain Command, `http://127.0.0.1:4700/excursions/EX-301?as=logistics`

- Terminal: `npx typesys app why examples/apps/recall-response --as logistics --invoke HoldLotsForRecall --input '{"recallId":"RCL-26-0412","lotIds":["L-7701"]}'`
- MCP, runtime MCP (`typesys-runtime` in .mcp.json, or `npm run mcp:http`; the Air Force domain): `typesys_preview_action`
- Implemented in: `examples/apps/recall-response/app.json`, `packages/workflow/src/engine.ts`, `docs/adr/0096-an-action-can-require-an-approved-workflow-step.md`, `docs/adr/0097-a-workflow-run-can-be-about-an-object.md`

### 8. When a source fails: What happens when a source system fails?

Stop the pharmacy inventory from the guide. A shipment still reads from the tracker and the sensor hub; its lots, and the sites the inventory holds, answer 503 and the page says the service could not answer, never shows an empty list. A recall run fails at the read it could not make, before anything is held. Start it again and the same pages recover.

1. Press Stop the pharmacy inventory, below. The table shows which reads still answer and which say the service could not be reached.
2. Open SH-1042: the tracker's and the sensor hub's values are all there, and Lots on board says the service could not answer. Open: A shipment with one system down, Cold Chain Command, `http://127.0.0.1:4700/shipments/SH-1042?as=qa`
3. Press Start it again and reload the shipment: the lots are back.
4. The runtime demo's Guardrails tab lists the call timeout, retries and circuit breaker in force, fires a burst of reads at the rate limit, bounds concurrency and refuses queries past their limits, each scenario checked against what the design says. Open: Resilience, rate limits and query guards, Runtime demo, `http://127.0.0.1:4000/#tab=guardrails&as=maintainer`

- Terminal: `npx typesys app links examples/apps/cold-chain --as qa --cross-source`
- MCP, runtime MCP (`typesys-runtime` in .mcp.json, or `npm run mcp:http`; the Air Force domain): `typesys_get_relationship`
- Implemented in: `packages/core/src/runtime/runtime.ts`, `docs/adr/0072-independent-services-behind-one-governed-contract.md`

### 9. Change and its impact: What changes when a semantic definition or policy evolves?

Record a baseline, change the model, compare. In the challenge, removing the embargo condition from the recall read policy was reported as a governance change and 28 new exposures: every field of the embargoed notice now returned to the coordinator and the auditor. The command exits 1, and names the checks to run.

1. Open Studio's Impact tab as quality assurance and press Record a baseline now: the model and how each caller's reads are decided, without values. Open: Impact in Studio, Studio · Cold Chain, `http://127.0.0.1:4401/#tab=impact&as=QA`
2. Press Compare with the model now. With nothing changed, nothing is reported; after a change, each new exposure or lost read is listed by caller.
3. See a real change measured from a terminal: npm run impact:demo releases readinessStatus to every Air Force reader and reports one new exposure, the parts it reaches and the check to run, then exits 1. Record and compare the same way in the Air Force Studio. Open: Impact in the Air Force Studio, Studio · Air Force, `http://127.0.0.1:4400/#tab=impact&as=Lead`

- Terminal: `npm run impact:demo`
- Terminal: `npx typesys app impact examples/apps/recall-response --as qa --record baseline.json`
- Terminal: `npx typesys app impact examples/apps/recall-response --as qa --against baseline.json`
- Terminal: `npx typesys app diff examples/apps/recall-response --against <previous app.json>`
- MCP, runtime MCP (`typesys-runtime` in .mcp.json, or `npm run mcp:http`; the Air Force domain): `typesys_impact`
- MCP, application MCP (`typesys-app` in .mcp.json): `typesys_app_diff`
- Implemented in: `packages/devkit/src/impact.ts`, `docs/evidence/showcase-challenge/transcript/07-evolve.txt`, `docs/adr/0099-impact-probes-the-objects-an-applications-checks-name.md`

### 10. Regressions and security: How does TypeSystem identify regressions and security consequences?

At every layer. The checker refuses a flow that invokes an approval-required Action without an approval, or an AI step's output reaching an Action unreviewed. Acceptance checks run as each caller through the API and in a browser. Impact compares decisions before and after. Hidden checks written before any code scored all three challenge runs. Mutation testing proves the tests catch planted defects.

1. From a terminal, verify Cold Chain Command: it is compiled and built, then its 21 acceptance checks run as each caller, through the API and in Chromium, the in-app explanations among them.
2. Exposures and lost reads are what Studio's impact view reports after a change. Open: Exposures in Studio's impact view, Studio · Cold Chain, `http://127.0.0.1:4401/#tab=impact&as=QA`

- Terminal: `npx typesys app verify examples/apps/cold-chain`
- Terminal: `npx typesys app verify examples/apps/recall-response`
- Terminal: `node packages/evaluation/dist/bin.js score --task recall-response --arm agent-with --dir examples/apps/recall-response --source agent --producer you`
- Terminal: `npm run mutation`
- MCP, application MCP (`typesys-app` in .mcp.json): `typesys_app_check`, `typesys_app_verify`
- Implemented in: `packages/workflow/src/validate.ts`, `packages/compiler/src/check.ts`, `packages/evaluation/hidden/recall-response.mjs`, `docs/evidence/showcase-challenge/README.md`
- What it does not show: The mutation suite runs for more than half an hour, so it is started by hand (locally, or as a manual workflow), never on a pull request. The hidden checks did not separate the three challenge runs: all scored 16 of 16.

## The tour: operating it

These have no page to show them on. Run each command from the repository root after `npm install && npm run build`.

### Prove the audit trail

Every audit row is a link in a hash chain, and each writer signs its chain's head with Ed25519 every N rows, every T seconds and on shutdown (ADR-0105). Verification catches a changed, deleted or reordered row, a chain cut short and a bad signature.

Needs: PostgreSQL. The showcase keeps its audit log in memory, so the chain is shown against a database.

1. Run the whole loop: serve, restart, verify, rewrite one refusal as an allow with the table owner's credentials, and verify again. The second verify fails, naming the row.
   `DATABASE_URL=postgres://<user>@localhost:5432/<database> npm run audit:demo`
2. For your own deployment: make a signing key pair, which prints the state.audit entries to paste.
   `npx typesys audit keygen --key-id audit-1 --out-dir .`
3. Verify every chain, row and signature a deployment wrote; export the trail and verify the file offline; prune rows past the retention, up to a signed checkpoint.
   `npx typesys audit verify deployments/airforce-durable.deployment.json`
   `npx typesys audit export deployments/airforce-durable.deployment.json --out trail.jsonl`
   `npx typesys audit verify --file trail.jsonl deployments/airforce-durable.deployment.json`
   `npx typesys audit prune deployments/airforce-durable.deployment.json`

- Implemented in: `packages/host/src/audit-cli.ts`, `scripts/audit-demo.ts`, `docs/adr/0105-the-audit-trail-can-be-verified.md`
- What it does not show: Someone who holds both the database and the signing key can rewrite history; anchoring checkpoints outside the database is the next step (docs/PRODUCTION-READINESS.md, item 9).

### Build, test and upgrade a deployment

A deployment is one JSON document: packs, sources, policies, identity and state. The host builds it, runs its policy tests as each persona, and checks an upgrade before it rolls by probing real objects as every persona, old against new.

Needs: Nothing more for the Air Force deployment, which keeps its state in memory.

1. Build the deployment and print its build id.
   `npx typesys deploy build deployments/airforce.deployment.json`
2. Run its policy tests: what each persona may see and do.
   `npx typesys deploy test deployments/airforce.deployment.json`
3. Check an upgrade that releases maintenance status to viewers. It is blocked, exit 1, with every read it would widen listed.
   `npx typesys deploy check deployments/airforce.deployment.json examples/upgrades/airforce-viewers-read-maintenance.deployment.json --packs-dir packs`
4. Serve it on this machine, rebuilt on change, with tokens and a first call printed.
   `npx typesys dev deployments/airforce.deployment.json`

- Implemented in: `packages/host/src/cli.ts`, `packages/host/src/check.ts`, `deployments/airforce.deployment.json`, `examples/upgrades/airforce-viewers-read-maintenance.deployment.json`

### Sign in through your identity provider

Promoting a development deployment makes it shared: people sign in through your OpenID Connect provider, its audit trail is signed and kept in Postgres, and MCP clients find the provider through /.well-known/oauth-protected-resource (RFC 9728).

Needs: A Postgres schema to onboard (SHOP_URL) and one for state (TYPESYS_STATE_URL); a provider's issuer and audience for real sign-in.

1. Onboard a database schema into a development deployment, with its policy tests.
   `npx typesys init shop --from postgres SHOP_URL --schema public`
2. Promote it: the shared document signs people in through the provider and writes a new audit signing key, whose private half is git-ignored.
   `npx typesys deploy promote shop/shop.deployment.json --issuer https://login.example.com --audience api://shop --roles-claim groups`
3. Check what promoting changed, create the audit tables and build.
   `npx typesys deploy check shop/shop.deployment.json shop/shop.shared.deployment.json`
   `npx typesys migrate shop/shop.shared.deployment.json`
   `npx typesys deploy build shop/shop.shared.deployment.json`
4. Write the files that run it: Docker Compose, or Kubernetes with --target k8s.
   `npx typesys deploy package shop/shop.shared.deployment.json --target compose --out deploy --host shop.example.com`

- Implemented in: `packages/host/src/promote.ts`, `packages/host/src/package.ts`, `packages/auth-oidc/src`, `docs/how-to/operate-a-deployment.md`
- What it does not show: The showcase signs in with demonstration tokens. Sign-in through a real provider needs that provider; docs/how-to/operate-a-deployment.md covers Entra ID, Okta and Keycloak.

### Encrypt fields, with keys in a KMS

A sensitive field is ciphertext in its store, bound to its record, while every consumer reads plaintext through the runtime (ADR-0033). In production only wrapped data keys sit in configuration and a KMS unwraps them (ADR-0037).

Needs: Nothing for the local proof. AWS KMS, or your own KeyEncryptionKey, for production.

1. See it live: the hospital store holds patient data only as AES-256-GCM ciphertext, and the runtime reads plaintext. Try Tamper with a stored ciphertext and Swap a ciphertext between records. Open: Encryption at rest in the runtime demo, Runtime demo, `http://127.0.0.1:4000/#tab=security&as=admin`
2. Make a development key for TYPESYS_ENCRYPTION_KEYS, as id:base64.
   `echo "k1:$(openssl rand -base64 32)"`
3. Run the KMS tests: startup fails without the KMS, revoking the key mid-lease stops reads, and service recovers.
   `npx vitest run packages/encryption/test/wrapped-keys.test.ts`

- Implemented in: `packages/encryption/src`, `packages/kms-aws/src`, `docs/how-to/encrypt-fields.md`, `docs/adr/0037-kms-backed-key-provider.md`
- What it does not show: Nothing here calls AWS. The KMS behaviour is shown with a stand-in key-encryption key; @typesys/kms-aws needs an AWS account to run against.

### Ship a domain pack

A pack is a signed, versioned domain: Types, the rules and sources a deployment must supply, and a digest. Inspection, verification, signing and upgrade checks all run offline (ADR-0059, ADR-0069).

Needs: openssl for a signing key.

1. See what a pack contains and what a deployment must supply; check its digest.
   `npx typesys pack inspect packs/coldchain-1.0.0.typesys-pack.json`
   `npx typesys pack verify packs/coldchain-1.0.0.typesys-pack.json`
2. Make an Ed25519 release key, sign the pack, and verify the signature against the key you trust.
   `openssl genpkey -algorithm ed25519 -out release.pem && openssl pkey -in release.pem -pubout -out release.pub`
   `npx typesys pack sign packs/coldchain-1.0.0.typesys-pack.json --key-id coldchain-release --private-key release.pem --out coldchain.signed.json`
   `npx typesys pack verify coldchain.signed.json --trust coldchain-release=release.pub`

- Implemented in: `packages/packs/src`, `packs/README.md`, `docs/how-to/ship-a-domain-pack.md`

### Onboard a new source

A governed model is proposed from a source's own metadata, every element citing its evidence, and kept apart from the approved definition until a person reviews it. The recall exchange was onboarded this way, from its OpenAPI document.

Needs: PostgreSQL. The demonstration drops and recreates schema mx in it.

1. Collect evidence from a database's catalog and a service's OpenAPI document, propose a model, apply an expert's review, install what was approved and read it through the runtime. Then the source changes and onboarding runs again: only the change is asked about.
   `DATABASE_URL=postgres://<user>@localhost:5432/<database> npm run onboard:demo`
2. The challenge's stage A shows the same for an HTTP service: the proposal, the review and the check against the running exchange.

- Implemented in: `packages/onboard/src`, `scripts/onboard-demo.ts`, `docs/how-to/onboard-a-source.md`, `docs/evidence/showcase-challenge/transcript/01-discover.txt`

### Draft an application from words

A mission is drafted from a brief, scaffolded and verified against acceptance checks as each caller. The drafting model sees only what its audience may read.

Needs: Nothing more: the demonstration replays a recorded model.

1. Draft a mission from a brief, with one round of feedback, and verify it: 10 checks.
   `npm run draft:demo`

- Implemented in: `packages/engineer/src`, `scripts/draft-demo.ts`, `docs/how-to/draft-a-mission-from-words.md`
- What it does not show: The recorded model replays a coding agent's answers; drafting with a live model needs a configured provider (--model and --llm-config).

## Lifecycle stages of the challenge

| Stage | What happens | Evidence |
| --- | --- | --- |
| A. Discover and connect | Onboard the recall exchange from its OpenAPI document: a proposal citing evidence, kept apart from the approved definition, then checked against the live service. | `docs/evidence/showcase-challenge/transcript/01-discover.txt` |
| B. Understand | Read the model as the coordinator: the task context, what each caller may do and why. | `docs/evidence/showcase-challenge/transcript/03-understand.txt` |
| C. Build | Write app.json, check, compile, build: the flow, two pages and 22 acceptance checks. | `docs/evidence/showcase-challenge/transcript/04-build.txt` |
| D. Operate | Verify as every caller, in the API and a browser; then score against the 16 hidden checks. | `docs/evidence/showcase-challenge/transcript/05-verify.txt` |
| E. Evolve | Remove the embargo condition, measure the impact, fix it. | `docs/evidence/showcase-challenge/transcript/07-evolve.txt` |
| F. Verify | Hidden checks, the comparison with and without TypeSystem's tools, and what it does not show. | `docs/evidence/showcase-challenge/README.md` |
