import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateCellPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executionEligible: {
      displayName: 'ExecutionEligible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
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
    plannedOperations: {
      displayName: 'PlannedOperations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    targetNamespace: {
      displayName: 'TargetNamespace';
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
   * Produce a planning artifact describing intended write operations and their targets without executing them.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionEligible: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly plannedOperations: ActionParam.PrimitiveType<'integer'>;

    readonly targetNamespace: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce a planning artifact describing intended write operations and their targets without executing them.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateCellPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateCellPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce a planning artifact describing intended write operations and their targets without executing them.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} executionEligible
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} plannedOperations
 * @param {ActionParam.PrimitiveType<"string">} targetNamespace
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateCellPlan extends ActionDefinition<generateCellPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateCellPlan';
    description: 'Produce a planning artifact describing intended write operations and their targets without executing them.';
    displayName: 'Generate Cell Plan';
    modifiedEntities: {
      CellPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: generateCellPlan.ParamsDefinition;
    rid: 'ri.action.generate-cell-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-cell-plan';

    signatures: generateCellPlan.Signatures;
  };
  apiName: 'generateCellPlan';
  type: 'action';
  unsanitizedApiName: 'generate-cell-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateCellPlan: generateCellPlan = {
  apiName: 'generateCellPlan',
  type: 'action',
  unsanitizedApiName: 'generate-cell-plan',
  osdkMetadata: $osdkMetadata,
};
