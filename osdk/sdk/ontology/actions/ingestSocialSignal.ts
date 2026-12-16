import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestSocialSignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    detectedRouteHint: {
      displayName: 'DetectedRouteHint';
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
    engagementScore: {
      displayName: 'EngagementScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    platform: {
      displayName: 'Platform';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postText: {
      displayName: 'PostText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processed: {
      displayName: 'Processed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Ingests a social media signal, extracts route hints, and computes an initial engagement score.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedRouteHint: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly platform: ActionParam.PrimitiveType<'string'>;

    readonly postText: ActionParam.PrimitiveType<'string'>;

    readonly processed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a social media signal, extracts route hints, and computes an initial engagement score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestSocialSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestSocialSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a social media signal, extracts route hints, and computes an initial engagement score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} detectedRouteHint
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [engagementScore]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} platform
 * @param {ActionParam.PrimitiveType<"string">} postText
 * @param {ActionParam.PrimitiveType<"boolean">} [processed]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestSocialSignal extends ActionDefinition<ingestSocialSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestSocialSignal';
    description: 'Ingests a social media signal, extracts route hints, and computes an initial engagement score.';
    displayName: 'Ingest Social Signal';
    modifiedEntities: {
      SocialSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestSocialSignal.ParamsDefinition;
    rid: 'ri.action.ingest-social-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-social-signal';

    signatures: ingestSocialSignal.Signatures;
  };
  apiName: 'ingestSocialSignal';
  type: 'action';
  unsanitizedApiName: 'ingest-social-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestSocialSignal: ingestSocialSignal = {
  apiName: 'ingestSocialSignal',
  type: 'action',
  unsanitizedApiName: 'ingest-social-signal',
  osdkMetadata: $osdkMetadata,
};
