import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAttestationChain {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chainVerified: {
      displayName: 'ChainVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    claimIssuer: {
      displayName: 'ClaimIssuer';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimSubject: {
      displayName: 'ClaimSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimType: {
      displayName: 'ClaimType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Verifies the attestation claim chain for a given actor descriptor, marking each claim as chain-verified if all issuer signatures and expiry windows are valid.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chainVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly claimIssuer: ActionParam.PrimitiveType<'string'>;

    readonly claimSubject: ActionParam.PrimitiveType<'string'>;

    readonly claimType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies the attestation claim chain for a given actor descriptor, marking each claim as chain-verified if all issuer signatures and expiry windows are valid.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAttestationChain.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAttestationChain.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies the attestation claim chain for a given actor descriptor, marking each claim as chain-verified if all issuer signatures and expiry windows are valid.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [chainVerified]
 * @param {ActionParam.PrimitiveType<"string">} claimIssuer
 * @param {ActionParam.PrimitiveType<"string">} claimSubject
 * @param {ActionParam.PrimitiveType<"string">} claimType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAttestationChain extends ActionDefinition<verifyAttestationChain.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAttestationChain';
    description: 'Verifies the attestation claim chain for a given actor descriptor, marking each claim as chain-verified if all issuer signatures and expiry windows are valid.';
    displayName: 'Verify Attestation Chain';
    modifiedEntities: {
      AttestationClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAttestationChain.ParamsDefinition;
    rid: 'ri.action.verify-attestation-chain';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-attestation-chain';

    signatures: verifyAttestationChain.Signatures;
  };
  apiName: 'verifyAttestationChain';
  type: 'action';
  unsanitizedApiName: 'verify-attestation-chain';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAttestationChain: verifyAttestationChain = {
  apiName: 'verifyAttestationChain',
  type: 'action',
  unsanitizedApiName: 'verify-attestation-chain',
  osdkMetadata: $osdkMetadata,
};
