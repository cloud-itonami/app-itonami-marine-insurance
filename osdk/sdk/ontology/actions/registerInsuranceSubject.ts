import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerInsuranceSubject {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageType: {
      displayName: 'CoverageType';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processedHere: {
      displayName: 'ProcessedHere';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    referencedInDescriptor: {
      displayName: 'ReferencedInDescriptor';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Register a marine insurance coverage type as a referenced subject in the descriptor ontology.
   */
  export interface Params {
    readonly coverageType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly processedHere: ActionParam.PrimitiveType<'boolean'>;

    readonly referencedInDescriptor: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a marine insurance coverage type as a referenced subject in the descriptor ontology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerInsuranceSubject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerInsuranceSubject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a marine insurance coverage type as a referenced subject in the descriptor ontology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} coverageType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} processedHere
 * @param {ActionParam.PrimitiveType<"boolean">} referencedInDescriptor
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerInsuranceSubject extends ActionDefinition<registerInsuranceSubject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerInsuranceSubject';
    description: 'Register a marine insurance coverage type as a referenced subject in the descriptor ontology.';
    displayName: 'Register Insurance Subject';
    modifiedEntities: {
      InsuranceSubject: {
        created: true;
        modified: false;
      };
    };
    parameters: registerInsuranceSubject.ParamsDefinition;
    rid: 'ri.action.register-insurance-subject';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-insurance-subject';

    signatures: registerInsuranceSubject.Signatures;
  };
  apiName: 'registerInsuranceSubject';
  type: 'action';
  unsanitizedApiName: 'register-insurance-subject';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerInsuranceSubject: registerInsuranceSubject = {
  apiName: 'registerInsuranceSubject',
  type: 'action',
  unsanitizedApiName: 'register-insurance-subject',
  osdkMetadata: $osdkMetadata,
};
