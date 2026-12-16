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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cheapestOptionId: {
      displayName: 'CheapestOptionId';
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
    rankAlgorithm: {
      displayName: 'RankAlgorithm';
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
    searchDate: {
      displayName: 'SearchDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalOptionsFound: {
      displayName: 'TotalOptionsFound';
      multiplicity: false;
      nullable: true;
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
   * Executes a fare search for an origin–destination–date query, ranks results by true total cost, and flags the cheapest, greenest, and fastest options.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cheapestOptionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly originCode: ActionParam.PrimitiveType<'string'>;

    readonly rankAlgorithm?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly searchDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalOptionsFound?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a fare search for an origin–destination–date query, ranks results by true total cost, and flags the cheapest, greenest, and fastest options.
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
 * Executes a fare search for an origin–destination–date query, ranks results by true total cost, and flags the cheapest, greenest, and fastest options.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [cheapestOptionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} originCode
 * @param {ActionParam.PrimitiveType<"string">} [rankAlgorithm]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} searchDate
 * @param {ActionParam.PrimitiveType<"integer">} [totalOptionsFound]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface searchAndRankFares extends ActionDefinition<searchAndRankFares.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'searchAndRankFares';
    description: 'Executes a fare search for an origin–destination–date query, ranks results by true total cost, and flags the cheapest, greenest, and fastest options.';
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
