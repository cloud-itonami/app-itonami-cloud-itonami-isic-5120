import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleGroundOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedDock: {
      displayName: 'AssignedDock';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    awbId: {
      displayName: 'AwbId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completed: {
      displayName: 'Completed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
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
   * Schedule a new ground operation event with dock assignment and timing.
   */
  export interface Params {
    readonly assignedDock?: ActionParam.PrimitiveType<'string'> | null;

    readonly awbId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly scheduledEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedule a new ground operation event with dock assignment and timing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleGroundOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleGroundOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedule a new ground operation event with dock assignment and timing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedDock]
 * @param {ActionParam.PrimitiveType<"string">} [awbId]
 * @param {ActionParam.PrimitiveType<"boolean">} [completed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleGroundOperation extends ActionDefinition<scheduleGroundOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleGroundOperation';
    description: 'Schedule a new ground operation event with dock assignment and timing.';
    displayName: 'Schedule Ground Operation';
    modifiedEntities: {
      GroundOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleGroundOperation.ParamsDefinition;
    rid: 'ri.action.schedule-ground-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-ground-operation';

    signatures: scheduleGroundOperation.Signatures;
  };
  apiName: 'scheduleGroundOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-ground-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleGroundOperation: scheduleGroundOperation = {
  apiName: 'scheduleGroundOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-ground-operation',
  osdkMetadata: $osdkMetadata,
};
