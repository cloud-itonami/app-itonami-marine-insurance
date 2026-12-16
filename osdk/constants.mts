export const REPO_FULL_NAME = "cloud-itonami/app-itonami-marine-insurance" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-marine-insurance-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marineinsuranceactordescriptor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMarineInsurance" as const;
export const ONTOLOGY_DISPLAY_NAME = "Marine Insurance Actor Descriptor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the marine-insurance actor descriptor, its deny-by-default gate, attestation claims, and cell-plan write intentions — explicitly excluding live underwriting, rating, or payment e" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "marineInsuranceActorDescriptorToRepositoryAnchor",
    "fromObject": "ActorDescriptor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "marineInsuranceActorDescriptorToCanonicalParent",
    "fromObject": "ActorDescriptor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/marine-insurance-actor-descriptor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorDescriptor": "entityId",
  "AttestationClaim": "entityId",
  "CellPlan": "entityId",
  "DenyByDefaultGate": "entityId",
  "InsuranceSubject": "entityId",
  "MigrationTodoItem": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-insurance-subject": {
    "objectType": "InsuranceSubject",
    "primaryKey": "entityId"
  },
  "generate-cell-plan": {
    "objectType": "CellPlan",
    "primaryKey": "entityId"
  },
  "verify-attestation-chain": {
    "objectType": "AttestationClaim",
    "primaryKey": "entityId"
  },
  "toggle-effect-suppression": {
    "objectType": "DenyByDefaultGate",
    "primaryKey": "entityId"
  },
  "complete-migration-item": {
    "objectType": "MigrationTodoItem",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
