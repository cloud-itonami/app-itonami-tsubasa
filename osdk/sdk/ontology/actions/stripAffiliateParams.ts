import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace stripAffiliateParams {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    airlineCode: {
      displayName: 'AirlineCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    baseFareUsd: {
      displayName: 'BaseFareUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkedBagFeeUsd: {
      displayName: 'CheckedBagFeeUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureDate: {
      displayName: 'DepartureDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    destinationCode: {
      displayName: 'DestinationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    originCode: {
      displayName: 'OriginCode';
      multiplicity: false;
      nullable: false;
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
   * Removes affiliate and tracking query parameters from the onward booking link, enforcing the Skyscanner inversion commitment.
   */
  export interface Params {
    readonly airlineCode: ActionParam.PrimitiveType<'string'>;

    readonly baseFareUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkedBagFeeUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly destinationCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly originCode: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Removes affiliate and tracking query parameters from the onward booking link, enforcing the Skyscanner inversion commitment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: stripAffiliateParams.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<stripAffiliateParams.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Removes affiliate and tracking query parameters from the onward booking link, enforcing the Skyscanner inversion commitment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} airlineCode
 * @param {ActionParam.PrimitiveType<"double">} [baseFareUsd]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [checkedBagFeeUsd]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [departureDate]
 * @param {ActionParam.PrimitiveType<"string">} destinationCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} originCode
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface stripAffiliateParams extends ActionDefinition<stripAffiliateParams.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'stripAffiliateParams';
    description: 'Removes affiliate and tracking query parameters from the onward booking link, enforcing the Skyscanner inversion commitment.';
    displayName: 'Strip Affiliate Parameters';
    modifiedEntities: {
      FareRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: stripAffiliateParams.ParamsDefinition;
    rid: 'ri.action.strip-affiliate-params';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'strip-affiliate-params';

    signatures: stripAffiliateParams.Signatures;
  };
  apiName: 'stripAffiliateParams';
  type: 'action';
  unsanitizedApiName: 'strip-affiliate-params';
  osdkMetadata: typeof $osdkMetadata;
}

export const stripAffiliateParams: stripAffiliateParams = {
  apiName: 'stripAffiliateParams',
  type: 'action',
  unsanitizedApiName: 'strip-affiliate-params',
  osdkMetadata: $osdkMetadata,
};
