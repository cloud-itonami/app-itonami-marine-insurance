export const REPO_FULL_NAME = "cloud-itonami/app-itonami-marine-insurance" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-marine-insurance-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marineinsuranceactordescriptor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMarineInsurance" as const;
export const ONTOLOGY_DISPLAY_NAME = "Marine Insurance Actor Descriptor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the marine-insurance actor descriptor, its deny-by-default gate, and the attestation pipeline that governs write-effect suppression without executing insurance operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "DenyByDefaultGate": "entityId",
  "AttestationClaim": "entityId",
  "CellPlan": "entityId",
  "MigrationTodoItem": "entityId",
  "InsuranceSubject": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-attestation-chain": {
    "objectType": "AttestationClaim",
    "primaryKey": "entityId"
  },
  "generate-cell-plan": {
    "objectType": "CellPlan",
    "primaryKey": "entityId"
  },
  "toggle-effect-suppression": {
    "objectType": "DenyByDefaultGate",
    "primaryKey": "entityId"
  },
  "complete-migration-item": {
    "objectType": "MigrationTodoItem",
    "primaryKey": "entityId"
  },
  "register-insurance-subject": {
    "objectType": "InsuranceSubject",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
