import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace searchAndRankFares {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureDate: {
      displayName: 'DepartureDate';
      multiplicity: false;
      nullable: false;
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
    originCode: {
      displayName: 'OriginCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passengerCount: {
      displayName: 'PassengerCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    searchStatus: {
      displayName: 'SearchStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tripType: {
      displayName: 'TripType';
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
   * Initiates a fare search for the given origin-destination-date, retrieves options from the search provider, and ranks them by true total cost, greenest, and fastest.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originCode: ActionParam.PrimitiveType<'string'>;

    readonly passengerCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly searchStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly tripType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a fare search for the given origin-destination-date, retrieves options from the search provider, and ranks them by true total cost, greenest, and fastest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: searchAndRankFares.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<searchAndRankFares.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a fare search for the given origin-destination-date, retrieves options from the search provider, and ranks them by true total cost, greenest, and fastest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} departureDate
 * @param {ActionParam.PrimitiveType<"string">} destinationCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originCode
 * @param {ActionParam.PrimitiveType<"integer">} [passengerCount]
 * @param {ActionParam.PrimitiveType<"string">} [searchStatus]
 * @param {ActionParam.PrimitiveType<"string">} [tripType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface searchAndRankFares extends ActionDefinition<searchAndRankFares.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'searchAndRankFares';
    description: 'Initiates a fare search for the given origin-destination-date, retrieves options from the search provider, and ranks them by true total cost, greenest, and fastest.';
    displayName: 'Search and Rank Fares';
    modifiedEntities: {
      RoutePlan: {
        created: true;
        modified: false;
      };
    };
    parameters: searchAndRankFares.ParamsDefinition;
    rid: 'ri.action.search-and-rank-fares';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'search-and-rank-fares';

    signatures: searchAndRankFares.Signatures;
  };
  apiName: 'searchAndRankFares';
  type: 'action';
  unsanitizedApiName: 'search-and-rank-fares';
  osdkMetadata: typeof $osdkMetadata;
}

export const searchAndRankFares: searchAndRankFares = {
  apiName: 'searchAndRankFares',
  type: 'action',
  unsanitizedApiName: 'search-and-rank-fares',
  osdkMetadata: $osdkMetadata,
};
