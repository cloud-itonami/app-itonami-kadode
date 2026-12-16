<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kadode — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kadode-v1`
- **Display Name**: Kadode Resignation Relay Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kadodeResignationRelayToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kadodeResignationRelayToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ResignationCase` (PK: `entityId`) — A worker's resignation situation tracked through the escalation ladder, classified by situation type and recommended lawful route.
- `ResignationDocument` (PK: `entityId`) — A content-addressed resignation document (退職届, 退職願, 即時退職通知, 内容証明, 有給取得届) generated for the worker with statutory basis citations.
- `MessengerRelay` (PK: `entityId`) — A relay record representing the 使者 (messenger) dispatch of a non-negotiating unilateral resignation, enforcing the non-代理人 boundary.
- `EscalationRung` (PK: `entityId`) — A rung on the escalation ladder (self → 使者 messenger → labour union → lawyer) with policy constraints and coverage metrics.
- `GovernorPolicy` (PK: `entityId`) — A policy record enforcing the non-弁 (UPL) boundary and charter-clean constraints, including egress and execution-mode governance.
- `MurakumoCoverage` (PK: `entityId`) — A coverage report record emitted by the Murakumo system tracking test coverage, risk counters, and governance compliance metrics.
