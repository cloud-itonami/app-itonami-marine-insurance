<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-marine-insurance — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-marine-insurance-v1`
- **Display Name**: Marine Insurance Actor Descriptor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `marineInsuranceActorDescriptorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `marineInsuranceActorDescriptorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorDescriptor` (PK: `entityId`) — The declarative identity and pipeline manifest for the marine-insurance actor. Captures what the actor names, what it requires, and which pipeline it declares — not what it execute
- `AttestationClaim` (PK: `entityId`) — A single attestation claim within the identity-claims chain. Each claim must be verified before the deny-by-default gate permits any effect to be emitted.
- `CellPlan` (PK: `entityId`) — A plan describing what would be written and where if effects were to be executed. Contains :effects as data only — the plan is not an executor.
- `DenyByDefaultGate` (PK: `entityId`) — The murakumo gate that suppresses all effects unless a complete attestation chain is present. This is the sole enforcement point in the repository.
- `InsuranceSubject` (PK: `entityId`) — A registered insurance subject (vessel, cargo, or hull) tracked for descriptor and attestation purposes. Does not represent live underwriting or rating.
- `MigrationTodoItem` (PK: `entityId`) — A single item from MIGRATION-TODO.md tracking codemod progress from the etzhayyim monorepo snapshot. All items start unchecked.
