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
      nullable: true;
      type: 'string';
    };
    bookingUrl: {
      displayName: 'BookingUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkedBagFee: {
      displayName: 'CheckedBagFee';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    co2EmissionsKg: {
      displayName: 'Co2EmissionsKg';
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
    headlineFare: {
      displayName: 'HeadlineFare';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    trueTotalCost: {
      displayName: 'TrueTotalCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Removes all affiliate and tracking parameters from the booking URL, ensuring the link points directly to the airline's own booking page.
   */
  export interface Params {
    readonly airlineCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly bookingUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkedBagFee: ActionParam.PrimitiveType<'double'>;

    readonly co2EmissionsKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headlineFare: ActionParam.PrimitiveType<'double'>;

    readonly trueTotalCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Removes all affiliate and tracking parameters from the booking URL, ensuring the link points directly to the airline's own booking page.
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
 * Removes all affiliate and tracking parameters from the booking URL, ensuring the link points directly to the airline's own booking page.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [airlineCode]
 * @param {ActionParam.PrimitiveType<"string">} [bookingUrl]
 * @param {ActionParam.PrimitiveType<"double">} checkedBagFee
 * @param {ActionParam.PrimitiveType<"double">} [co2EmissionsKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} headlineFare
 * @param {ActionParam.PrimitiveType<"double">} trueTotalCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface stripAffiliateParams extends ActionDefinition<stripAffiliateParams.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'stripAffiliateParams';
    description: "Removes all affiliate and tracking parameters from the booking URL, ensuring the link points directly to the airline's own booking page.";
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
