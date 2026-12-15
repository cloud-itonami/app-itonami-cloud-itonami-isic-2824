import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyDesignRules {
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
   * Runs jurisdiction-specific design rule verification against a machinery unit.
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
     * Runs jurisdiction-specific design rule verification against a machinery unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyDesignRules.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyDesignRules.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs jurisdiction-specific design rule verification against a machinery unit.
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
export interface verifyDesignRules extends ActionDefinition<verifyDesignRules.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyDesignRules';
    description: 'Runs jurisdiction-specific design rule verification against a machinery unit.';
    displayName: 'Verify Design Rules';
    modifiedEntities: {
      MachineryUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyDesignRules.ParamsDefinition;
    rid: 'ri.action.verify-design-rules';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-design-rules';

    signatures: verifyDesignRules.Signatures;
  };
  apiName: 'verifyDesignRules';
  type: 'action';
  unsanitizedApiName: 'verify-design-rules';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyDesignRules: verifyDesignRules = {
  apiName: 'verifyDesignRules',
  type: 'action',
  unsanitizedApiName: 'verify-design-rules',
  osdkMetadata: $osdkMetadata,
};
