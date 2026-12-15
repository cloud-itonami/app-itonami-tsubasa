import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateFareDigest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyCount: {
      displayName: 'AnomalyCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    averageTrueTotalCost: {
      displayName: 'AverageTrueTotalCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    digestDate: {
      displayName: 'DigestDate';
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
    lowestFareFound: {
      displayName: 'LowestFareFound';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    totalRoutesScanned: {
      displayName: 'TotalRoutesScanned';
      multiplicity: false;
      nullable: false;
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
   * Aggregates all completed route plans within a time window into a digest, computing averages, anomalies, and trend summaries.
   */
  export interface Params {
    readonly anomalyCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly averageTrueTotalCost: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly digestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lowestFareFound?: ActionParam.PrimitiveType<'double'> | null;

    readonly totalRoutesScanned: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates all completed route plans within a time window into a digest, computing averages, anomalies, and trend summaries.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateFareDigest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateFareDigest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates all completed route plans within a time window into a digest, computing averages, anomalies, and trend summaries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [anomalyCount]
 * @param {ActionParam.PrimitiveType<"double">} averageTrueTotalCost
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} digestDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [lowestFareFound]
 * @param {ActionParam.PrimitiveType<"integer">} totalRoutesScanned
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateFareDigest extends ActionDefinition<generateFareDigest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateFareDigest';
    description: 'Aggregates all completed route plans within a time window into a digest, computing averages, anomalies, and trend summaries.';
    displayName: 'Generate Fare Digest';
    modifiedEntities: {
      FareDigest: {
        created: true;
        modified: false;
      };
    };
    parameters: generateFareDigest.ParamsDefinition;
    rid: 'ri.action.generate-fare-digest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-fare-digest';

    signatures: generateFareDigest.Signatures;
  };
  apiName: 'generateFareDigest';
  type: 'action';
  unsanitizedApiName: 'generate-fare-digest';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateFareDigest: generateFareDigest = {
  apiName: 'generateFareDigest',
  type: 'action',
  unsanitizedApiName: 'generate-fare-digest',
  osdkMetadata: $osdkMetadata,
};
