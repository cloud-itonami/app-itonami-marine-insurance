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
    attestationRequired: {
      displayName: 'AttestationRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectSuppressionActive: {
      displayName: 'EffectSuppressionActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lineCount: {
      displayName: 'LineCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceFile: {
      displayName: 'SourceFile';
      multiplicity: false;
      nullable: false;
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
   * Activate or deactivate the deny-by-default gate to allow or block all write effects.
   */
  export interface Params {
    readonly attestationRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectSuppressionActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lineCount: ActionParam.PrimitiveType<'integer'>;

    readonly sourceFile: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate or deactivate the deny-by-default gate to allow or block all write effects.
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
 * Activate or deactivate the deny-by-default gate to allow or block all write effects.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} attestationRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [effectSuppressionActive]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} lineCount
 * @param {ActionParam.PrimitiveType<"string">} sourceFile
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface toggleEffectSuppression extends ActionDefinition<toggleEffectSuppression.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'toggleEffectSuppression';
    description: 'Activate or deactivate the deny-by-default gate to allow or block all write effects.';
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
