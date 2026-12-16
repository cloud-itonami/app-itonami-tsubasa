import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshOpenflightsSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    airportCount: {
      displayName: 'AirportCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    refreshedAt: {
      displayName: 'RefreshedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    routeCount: {
      displayName: 'RouteCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    snapshotDate: {
      displayName: 'SnapshotDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Pulls the latest OpenFlights airport and route data and creates a new timestamped snapshot.
   */
  export interface Params {
    readonly airportCount: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly refreshedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeCount: ActionParam.PrimitiveType<'integer'>;

    readonly snapshotDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pulls the latest OpenFlights airport and route data and creates a new timestamped snapshot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshOpenflightsSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshOpenflightsSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pulls the latest OpenFlights airport and route data and creates a new timestamped snapshot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} airportCount
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [refreshedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} routeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotDate
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshOpenflightsSnapshot extends ActionDefinition<refreshOpenflightsSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshOpenflightsSnapshot';
    description: 'Pulls the latest OpenFlights airport and route data and creates a new timestamped snapshot.';
    displayName: 'Refresh OpenFlights Snapshot';
    modifiedEntities: {
      OpenFlightsSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshOpenflightsSnapshot.ParamsDefinition;
    rid: 'ri.action.refresh-openflights-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-openflights-snapshot';

    signatures: refreshOpenflightsSnapshot.Signatures;
  };
  apiName: 'refreshOpenflightsSnapshot';
  type: 'action';
  unsanitizedApiName: 'refresh-openflights-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshOpenflightsSnapshot: refreshOpenflightsSnapshot = {
  apiName: 'refreshOpenflightsSnapshot',
  type: 'action',
  unsanitizedApiName: 'refresh-openflights-snapshot',
  osdkMetadata: $osdkMetadata,
};
