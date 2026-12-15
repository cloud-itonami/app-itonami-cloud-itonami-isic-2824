import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMachineryUnit {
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isStabilityCertified: {
      displayName: 'IsStabilityCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productionStatus: {
      displayName: 'ProductionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    serialNumber: {
      displayName: 'SerialNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitModel: {
      displayName: 'UnitModel';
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
   * Registers a new machinery unit into the manufacturing pipeline for tracking and governance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isStabilityCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly serialNumber: ActionParam.PrimitiveType<'string'>;

    readonly unitModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new machinery unit into the manufacturing pipeline for tracking and governance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMachineryUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMachineryUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new machinery unit into the manufacturing pipeline for tracking and governance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isStabilityCertified]
 * @param {ActionParam.PrimitiveType<"string">} [productionStatus]
 * @param {ActionParam.PrimitiveType<"string">} serialNumber
 * @param {ActionParam.PrimitiveType<"string">} unitModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMachineryUnit extends ActionDefinition<registerMachineryUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMachineryUnit';
    description: 'Registers a new machinery unit into the manufacturing pipeline for tracking and governance.';
    displayName: 'Register Machinery Unit';
    modifiedEntities: {
      MachineryUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMachineryUnit.ParamsDefinition;
    rid: 'ri.action.register-machinery-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-machinery-unit';

    signatures: registerMachineryUnit.Signatures;
  };
  apiName: 'registerMachineryUnit';
  type: 'action';
  unsanitizedApiName: 'register-machinery-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMachineryUnit: registerMachineryUnit = {
  apiName: 'registerMachineryUnit',
  type: 'action',
  unsanitizedApiName: 'register-machinery-unit',
  osdkMetadata: $osdkMetadata,
};
