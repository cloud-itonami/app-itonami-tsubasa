import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rotateIdentityToken {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anonymousId: {
      displayName: 'AnonymousId';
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
      nullable: false;
      type: 'boolean';
    };
    lastUsedAt: {
      displayName: 'LastUsedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionDurationMinutes: {
      displayName: 'SessionDurationMinutes';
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
   * Creates a new anonymous identity token and revokes the previous one, maintaining session continuity without persistent tracking.
   */
  export interface Params {
    readonly anonymousId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUsedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new anonymous identity token and revokes the previous one, maintaining session continuity without persistent tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rotateIdentityToken.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rotateIdentityToken.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new anonymous identity token and revokes the previous one, maintaining session continuity without persistent tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} anonymousId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isRevoked
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUsedAt]
 * @param {ActionParam.PrimitiveType<"integer">} sessionDurationMinutes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rotateIdentityToken extends ActionDefinition<rotateIdentityToken.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rotateIdentityToken';
    description: 'Creates a new anonymous identity token and revokes the previous one, maintaining session continuity without persistent tracking.';
    displayName: 'Rotate Identity Token';
    modifiedEntities: {
      IdentityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: rotateIdentityToken.ParamsDefinition;
    rid: 'ri.action.rotate-identity-token';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rotate-identity-token';

    signatures: rotateIdentityToken.Signatures;
  };
  apiName: 'rotateIdentityToken';
  type: 'action';
  unsanitizedApiName: 'rotate-identity-token';
  osdkMetadata: typeof $osdkMetadata;
}

export const rotateIdentityToken: rotateIdentityToken = {
  apiName: 'rotateIdentityToken',
  type: 'action',
  unsanitizedApiName: 'rotate-identity-token',
  osdkMetadata: $osdkMetadata,
};
