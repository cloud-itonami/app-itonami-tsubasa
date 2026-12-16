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
    averageCo2Kg: {
      displayName: 'AverageCo2Kg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    maxTrueTotalCostUsd: {
      displayName: 'MaxTrueTotalCostUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    minTrueTotalCostUsd: {
      displayName: 'MinTrueTotalCostUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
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
    routePlanId: {
      displayName: 'RoutePlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summaryText: {
      displayName: 'SummaryText';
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
   * Produces a summarized digest of all fare options within a route plan, including average CO₂ and cost range.
   */
  export interface Params {
    readonly averageCo2Kg: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxTrueTotalCostUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly minTrueTotalCostUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routePlanId: ActionParam.PrimitiveType<'string'>;

    readonly summaryText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a summarized digest of all fare options within a route plan, including average CO₂ and cost range.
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
 * Produces a summarized digest of all fare options within a route plan, including average CO₂ and cost range.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} averageCo2Kg
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [maxTrueTotalCostUsd]
 * @param {ActionParam.PrimitiveType<"double">} [minTrueTotalCostUsd]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} routePlanId
 * @param {ActionParam.PrimitiveType<"string">} summaryText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateFareDigest extends ActionDefinition<generateFareDigest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateFareDigest';
    description: 'Produces a summarized digest of all fare options within a route plan, including average CO₂ and cost range.';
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
