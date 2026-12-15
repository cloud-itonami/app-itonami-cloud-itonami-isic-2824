import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueStabilityCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificateNumber: {
      displayName: 'CertificateNumber';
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
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuanceTimestamp: {
      displayName: 'IssuanceTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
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
    validityPeriod: {
      displayName: 'ValidityPeriod';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Finalizes and issues a stability certificate for a machinery unit that has passed all tests.
   */
  export interface Params {
    readonly certificateNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validityPeriod: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and issues a stability certificate for a machinery unit that has passed all tests.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueStabilityCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueStabilityCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and issues a stability certificate for a machinery unit that has passed all tests.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificateNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuanceTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [issuingAuthority]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} validityPeriod
 */
export interface issueStabilityCertificate extends ActionDefinition<issueStabilityCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueStabilityCertificate';
    description: 'Finalizes and issues a stability certificate for a machinery unit that has passed all tests.';
    displayName: 'Issue Stability Certificate';
    modifiedEntities: {
      StabilityCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: issueStabilityCertificate.ParamsDefinition;
    rid: 'ri.action.issue-stability-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-stability-certificate';

    signatures: issueStabilityCertificate.Signatures;
  };
  apiName: 'issueStabilityCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-stability-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueStabilityCertificate: issueStabilityCertificate = {
  apiName: 'issueStabilityCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-stability-certificate',
  osdkMetadata: $osdkMetadata,
};
