import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-marine-insurance under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "The declarative manifest that names the actor, declares its identity claims, and specifies the pipeline it would execute if deployed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didWebIdentifier: str(),
    resolvableDid: str(),
    runtimeDeclaration: str(),
    edgeDeclaration: str(),
    snapshotDate: ts(),
    migrationPending: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDenyByDefaultGate = defineObject({
  apiName: "DenyByDefaultGate",
  displayName: "Deny-by-Default Gate",
  pluralDisplayName: "Deny-by-Default Gates",
  description: "The murakumo gate logic that suppresses all write effects unless a complete attestation chain is present.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFile: str(),
    lineCount: int(),
    attestationRequired: bool(),
    effectSuppressionActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationClaim = defineObject({
  apiName: "AttestationClaim",
  displayName: "Attestation Claim",
  pluralDisplayName: "Attestation Claims",
  description: "An identity or capability claim that must be verified before the gate permits any write effect.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimType: str(),
    issuerDid: str(),
    verified: bool(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "The planning artifact returned by the gate that describes what would be written and where, without performing the write.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetNamespace: str(),
    plannedOperations: int(),
    executionEligible: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationTodoItem = defineObject({
  apiName: "MigrationTodoItem",
  displayName: "Migration TODO Item",
  pluralDisplayName: "Migration TODO Items",
  description: "An individual unchecked item in the MIGRATION-TODO.md tracking codemod progress.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemDescription: str(),
    completed: bool(),
    priority: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInsuranceSubject = defineObject({
  apiName: "InsuranceSubject",
  displayName: "Insurance Subject",
  pluralDisplayName: "Insurance Subjects",
  description: "A marine insurance coverage type referenced by the descriptor but not processed in this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coverageType: str(),
    processedHere: bool(),
    referencedInDescriptor: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernsDescriptor = defineLink({
  apiName: "governsDescriptor",
  one: {
    object: objDenyByDefaultGate,
    metadata: {
      apiName: "governedDescriptors",
      displayName: "governedDescriptors",
      pluralDisplayName: "governedDescriptors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDescriptor,
    metadata: {
      apiName: "governingGate",
      displayName: "governingGate",
      pluralDisplayName: "governingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequiresAttestation = defineLink({
  apiName: "requiresAttestation",
  one: {
    object: objDenyByDefaultGate,
    metadata: {
      apiName: "requiredClaims",
      displayName: "requiredClaims",
      pluralDisplayName: "requiredClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationClaim,
    metadata: {
      apiName: "requiredByGate",
      displayName: "requiredByGate",
      pluralDisplayName: "requiredByGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesCellPlan = defineLink({
  apiName: "producesCellPlan",
  one: {
    object: objDenyByDefaultGate,
    metadata: {
      apiName: "generatedPlans",
      displayName: "generatedPlans",
      pluralDisplayName: "generatedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "producingGate",
      displayName: "producingGate",
      pluralDisplayName: "producingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksMigration = defineLink({
  apiName: "tracksMigration",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "migrationItems",
      displayName: "migrationItems",
      pluralDisplayName: "migrationItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationTodoItem,
    metadata: {
      apiName: "trackedByDescriptor",
      displayName: "trackedByDescriptor",
      pluralDisplayName: "trackedByDescriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesSubject = defineLink({
  apiName: "referencesSubject",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "referencedSubjects",
      displayName: "referencedSubjects",
      pluralDisplayName: "referencedSubjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInsuranceSubject,
    metadata: {
      apiName: "referencingDescriptor",
      displayName: "referencingDescriptor",
      pluralDisplayName: "referencingDescriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyAttestationChain = defineCreateObjectAction({
  objectType: objAttestationClaim,
  apiName: "verify-attestation-chain",
  displayName: "Verify Attestation Chain",
  description: "Cryptographically verify a claim and update its verified status, enabling or blocking gate effect emission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimType: reqStr(),
    issuerDid: reqStr(),
    verified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCellPlan = defineCreateObjectAction({
  objectType: objCellPlan,
  apiName: "generate-cell-plan",
  displayName: "Generate Cell Plan",
  description: "Produce a planning artifact describing intended write operations and their targets without executing them.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetNamespace: reqStr(),
    plannedOperations: reqInt(),
    executionEligible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleEffectSuppression = defineCreateObjectAction({
  objectType: objDenyByDefaultGate,
  apiName: "toggle-effect-suppression",
  displayName: "Toggle Effect Suppression",
  description: "Activate or deactivate the deny-by-default gate to allow or block all write effects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFile: reqStr(),
    lineCount: reqInt(),
    attestationRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMigrationItem = defineCreateObjectAction({
  objectType: objMigrationTodoItem,
  apiName: "complete-migration-item",
  displayName: "Complete Migration Item",
  description: "Mark a codemod migration TODO item as completed and decrement the pending count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemDescription: reqStr(),
    completed: reqBool(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterInsuranceSubject = defineCreateObjectAction({
  objectType: objInsuranceSubject,
  apiName: "register-insurance-subject",
  displayName: "Register Insurance Subject",
  description: "Register a marine insurance coverage type as a referenced subject in the descriptor ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coverageType: reqStr(),
    processedHere: reqBool(),
    referencedInDescriptor: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
