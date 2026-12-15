import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchMessengerRelay {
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
    isUnilateral: {
      displayName: 'IsUnilateral';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    refusalReason: {
      displayName: 'RefusalReason';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    relayStatus: {
      displayName: 'RelayStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relayTimestamp: {
      displayName: 'RelayTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Relays an already-formed unilateral resignation as a 使者, refusing if negotiation is required.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUnilateral: ActionParam.PrimitiveType<'boolean'>;

    readonly refusalReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly relayStatus: ActionParam.PrimitiveType<'string'>;

    readonly relayTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Relays an already-formed unilateral resignation as a 使者, refusing if negotiation is required.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchMessengerRelay.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchMessengerRelay.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Relays an already-formed unilateral resignation as a 使者, refusing if negotiation is required.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isUnilateral
 * @param {ActionParam.PrimitiveType<"string">} [refusalReason]
 * @param {ActionParam.PrimitiveType<"string">} relayStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} relayTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchMessengerRelay extends ActionDefinition<dispatchMessengerRelay.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchMessengerRelay';
    description: 'Relays an already-formed unilateral resignation as a 使者, refusing if negotiation is required.';
    displayName: 'Dispatch Messenger Relay';
    modifiedEntities: {
      MessengerRelay: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchMessengerRelay.ParamsDefinition;
    rid: 'ri.action.dispatch-messenger-relay';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-messenger-relay';

    signatures: dispatchMessengerRelay.Signatures;
  };
  apiName: 'dispatchMessengerRelay';
  type: 'action';
  unsanitizedApiName: 'dispatch-messenger-relay';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchMessengerRelay: dispatchMessengerRelay = {
  apiName: 'dispatchMessengerRelay',
  type: 'action',
  unsanitizedApiName: 'dispatch-messenger-relay',
  osdkMetadata: $osdkMetadata,
};
