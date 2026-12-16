import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace toggleEffectSuppression {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    gateActive: {
      displayName: 'GateActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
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
    requiredClaimCount: {
      displayName: 'RequiredClaimCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceFileDigest: {
      displayName: 'SourceFileDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    suppressionCount: {
      displayName: 'SuppressionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Toggles the deny-by-default gate between active and inactive states. When active, no effects are emitted unless the full attestation chain is verified.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateActive: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiredClaimCount: ActionParam.PrimitiveType<'integer'>;

    readonly sourceFileDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly suppressionCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Toggles the deny-by-default gate between active and inactive states. When active, no effects are emitted unless the full attestation chain is verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: toggleEffectSuppression.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<toggleEffectSuppression.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Toggles the deny-by-default gate between active and inactive states. When active, no effects are emitted unless the full attestation chain is verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} gateActive
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} requiredClaimCount
 * @param {ActionParam.PrimitiveType<"string">} [sourceFileDigest]
 * @param {ActionParam.PrimitiveType<"integer">} suppressionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface toggleEffectSuppression extends ActionDefinition<toggleEffectSuppression.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'toggleEffectSuppression';
    description: 'Toggles the deny-by-default gate between active and inactive states. When active, no effects are emitted unless the full attestation chain is verified.';
    displayName: 'Toggle Effect Suppression';
    modifiedEntities: {
      DenyByDefaultGate: {
        created: true;
        modified: false;
      };
    };
    parameters: toggleEffectSuppression.ParamsDefinition;
    rid: 'ri.action.toggle-effect-suppression';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'toggle-effect-suppression';

    signatures: toggleEffectSuppression.Signatures;
  };
  apiName: 'toggleEffectSuppression';
  type: 'action';
  unsanitizedApiName: 'toggle-effect-suppression';
  osdkMetadata: typeof $osdkMetadata;
}

export const toggleEffectSuppression: toggleEffectSuppression = {
  apiName: 'toggleEffectSuppression',
  type: 'action',
  unsanitizedApiName: 'toggle-effect-suppression',
  osdkMetadata: $osdkMetadata,
};
