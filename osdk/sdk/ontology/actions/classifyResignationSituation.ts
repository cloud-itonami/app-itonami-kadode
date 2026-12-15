import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyResignationSituation {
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
    employerName: {
      displayName: 'EmployerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    employmentType: {
      displayName: 'EmploymentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    escalationLevel: {
      displayName: 'EscalationLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isNegotiationRequired: {
      displayName: 'IsNegotiationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resignationDate: {
      displayName: 'ResignationDate';
      multiplicity: false;
      nullable: true;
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Classifies a worker's situation and assigns the appropriate escalation rung on the ladder.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly employerName: ActionParam.PrimitiveType<'string'>;

    readonly employmentType: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNegotiationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resignationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Classifies a worker's situation and assigns the appropriate escalation rung on the ladder.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyResignationSituation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyResignationSituation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Classifies a worker's situation and assigns the appropriate escalation rung on the ladder.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} employerName
 * @param {ActionParam.PrimitiveType<"string">} employmentType
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [escalationLevel]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isNegotiationRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resignationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface classifyResignationSituation extends ActionDefinition<classifyResignationSituation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyResignationSituation';
    description: "Classifies a worker's situation and assigns the appropriate escalation rung on the ladder.";
    displayName: 'Classify Resignation Situation';
    modifiedEntities: {
      ResignationCase: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyResignationSituation.ParamsDefinition;
    rid: 'ri.action.classify-resignation-situation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-resignation-situation';

    signatures: classifyResignationSituation.Signatures;
  };
  apiName: 'classifyResignationSituation';
  type: 'action';
  unsanitizedApiName: 'classify-resignation-situation';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyResignationSituation: classifyResignationSituation = {
  apiName: 'classifyResignationSituation',
  type: 'action',
  unsanitizedApiName: 'classify-resignation-situation',
  osdkMetadata: $osdkMetadata,
};
