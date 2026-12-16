import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "The declarative identity and pipeline manifest for the marine-insurance actor. Captures what the actor names, what it requires, and which pipeline it declares — not what it execute",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didWebIdentifier: str(),
    didWebResolvable: bool(),
    runtimeTarget: str(),
    snapshotDate: ts(),
    manifestDigest: str(),
    codemodComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationClaim = defineObject({
  apiName: "AttestationClaim",
  displayName: "Attestation Claim",
  pluralDisplayName: "Attestation Claims",
  description: "A single attestation claim within the identity-claims chain. Each claim must be verified before the deny-by-default gate permits any effect to be emitted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimSubject: str(),
    claimIssuer: str(),
    claimType: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    chainVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "A plan describing what would be written and where if effects were to be executed. Contains :effects as data only — the plan is not an executor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetCell: str(),
    plannedEffectCount: int(),
    effectDigest: str(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDenyByDefaultGate = defineObject({
  apiName: "DenyByDefaultGate",
  displayName: "Deny-By-Default Gate",
  pluralDisplayName: "Deny-By-Default Gates",
  description: "The murakumo gate that suppresses all effects unless a complete attestation chain is present. This is the sole enforcement point in the repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateActive: bool(),
    requiredClaimCount: int(),
    suppressionCount: int(),
    lastEvaluatedAt: ts(),
    sourceFileDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInsuranceSubject = defineObject({
  apiName: "InsuranceSubject",
  displayName: "Insurance Subject",
  pluralDisplayName: "Insurance Subjects",
  description: "A registered insurance subject (vessel, cargo, or hull) tracked for descriptor and attestation purposes. Does not represent live underwriting or rating.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectName: str(),
    subjectCategory: str(),
    registeredAt: ts(),
    registrationDigest: str(),
    active: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationTodoItem = defineObject({
  apiName: "MigrationTodoItem",
  displayName: "Migration Todo Item",
  pluralDisplayName: "Migration Todo Items",
  description: "A single item from MIGRATION-TODO.md tracking codemod progress from the etzhayyim monorepo snapshot. All items start unchecked.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemDescription: str(),
    completed: bool(),
    sourcePath: str(),
    addedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorDescriptorHasAttestationClaim = defineLink({
  apiName: "actorDescriptorHasAttestationClaim",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "attestationClaims",
      displayName: "attestationClaims",
      pluralDisplayName: "attestationClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationClaim,
    metadata: {
      apiName: "actorDescriptor",
      displayName: "actorDescriptor",
      pluralDisplayName: "actorDescriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDescriptorHasCellPlan = defineLink({
  apiName: "actorDescriptorHasCellPlan",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "cellPlans",
      displayName: "cellPlans",
      pluralDisplayName: "cellPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "actorDescriptor",
      displayName: "actorDescriptor",
      pluralDisplayName: "actorDescriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDenyByDefaultGateRequiresAttestationClaim = defineLink({
  apiName: "denyByDefaultGateRequiresAttestationClaim",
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
      apiName: "denyByDefaultGate",
      displayName: "denyByDefaultGate",
      pluralDisplayName: "denyByDefaultGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellPlanTargetsInsuranceSubject = defineLink({
  apiName: "cellPlanTargetsInsuranceSubject",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "targetSubjects",
      displayName: "targetSubjects",
      pluralDisplayName: "targetSubjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInsuranceSubject,
    metadata: {
      apiName: "cellPlan",
      displayName: "cellPlan",
      pluralDisplayName: "cellPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDescriptorHasMigrationTodoItem = defineLink({
  apiName: "actorDescriptorHasMigrationTodoItem",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "migrationTodoItems",
      displayName: "migrationTodoItems",
      pluralDisplayName: "migrationTodoItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationTodoItem,
    metadata: {
      apiName: "actorDescriptor",
      displayName: "actorDescriptor",
      pluralDisplayName: "actorDescriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "marineInsuranceActorDescriptorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "marineInsuranceActorDescriptorGovernedRecords",
      displayName: "marineInsuranceActorDescriptorGovernedRecords",
      pluralDisplayName: "marineInsuranceActorDescriptorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDescriptor,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "marineInsuranceActorDescriptorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "marineInsuranceActorDescriptorDomainItems",
      displayName: "marineInsuranceActorDescriptorDomainItems",
      pluralDisplayName: "marineInsuranceActorDescriptorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDescriptor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterInsuranceSubject = defineCreateObjectAction({
  objectType: objInsuranceSubject,
  apiName: "register-insurance-subject",
  displayName: "Register Insurance Subject",
  description: "Registers a new insurance subject (vessel, cargo, or hull) into the descriptor pipeline for attestation and cell-plan tracking. Does not initiate underwriting.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectName: reqStr(),
    subjectCategory: reqStr(),
    registeredAt: reqTs(),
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
  description: "Produces a cell plan describing what effects would be written and where. The plan is data only — no write is executed by this action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetCell: reqStr(),
    plannedEffectCount: reqInt(),
    effectDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAttestationChain = defineCreateObjectAction({
  objectType: objAttestationClaim,
  apiName: "verify-attestation-chain",
  displayName: "Verify Attestation Chain",
  description: "Verifies the attestation claim chain for a given actor descriptor, marking each claim as chain-verified if all issuer signatures and expiry windows are valid.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimSubject: reqStr(),
    claimIssuer: reqStr(),
    claimType: reqStr(),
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
  description: "Toggles the deny-by-default gate between active and inactive states. When active, no effects are emitted unless the full attestation chain is verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateActive: reqBool(),
    requiredClaimCount: reqInt(),
    suppressionCount: reqInt(),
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
  description: "Marks a single codemod migration todo item as completed, updating the overall codemod progress tracked in MIGRATION-TODO.md.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemDescription: reqStr(),
    completed: reqBool(),
    sourcePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
