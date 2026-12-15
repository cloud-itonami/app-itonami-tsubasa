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
    engagementCount: {
      displayName: 'EngagementCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isRelevant: {
      displayName: 'IsRelevant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    platform: {
      displayName: 'Platform';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postContent: {
      displayName: 'PostContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sentimentScore: {
      displayName: 'SentimentScore';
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
   * Ingests a social media post into the ontology, classifies relevance, and computes sentiment score for potential fare enrichment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isRelevant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly platform: ActionParam.PrimitiveType<'string'>;

    readonly postContent: ActionParam.PrimitiveType<'string'>;

    readonly sentimentScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a social media post into the ontology, classifies relevance, and computes sentiment score for potential fare enrichment.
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
 * Ingests a social media post into the ontology, classifies relevance, and computes sentiment score for potential fare enrichment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [engagementCount]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isRelevant]
 * @param {ActionParam.PrimitiveType<"string">} platform
 * @param {ActionParam.PrimitiveType<"string">} postContent
 * @param {ActionParam.PrimitiveType<"double">} sentimentScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestSocialSignal extends ActionDefinition<ingestSocialSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestSocialSignal';
    description: 'Ingests a social media post into the ontology, classifies relevance, and computes sentiment score for potential fare enrichment.';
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
