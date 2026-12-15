import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace raiseAirworthinessFlag {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    awbId: {
      displayName: 'AwbId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagId: {
      displayName: 'FlagId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagType: {
      displayName: 'FlagType';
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
    raisedAt: {
      displayName: 'RaisedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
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
   * Flag a weight-and-balance, dangerous goods, or airworthiness concern on a shipment.
   */
  export interface Params {
    readonly awbId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId: ActionParam.PrimitiveType<'string'>;

    readonly flagType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly raisedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a weight-and-balance, dangerous goods, or airworthiness concern on a shipment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: raiseAirworthinessFlag.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<raiseAirworthinessFlag.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a weight-and-balance, dangerous goods, or airworthiness concern on a shipment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [awbId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flagId
 * @param {ActionParam.PrimitiveType<"string">} flagType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} raisedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface raiseAirworthinessFlag extends ActionDefinition<raiseAirworthinessFlag.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'raiseAirworthinessFlag';
    description: 'Flag a weight-and-balance, dangerous goods, or airworthiness concern on a shipment.';
    displayName: 'Raise Airworthiness Flag';
    modifiedEntities: {
      AirworthinessFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: raiseAirworthinessFlag.ParamsDefinition;
    rid: 'ri.action.raise-airworthiness-flag';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'raise-airworthiness-flag';

    signatures: raiseAirworthinessFlag.Signatures;
  };
  apiName: 'raiseAirworthinessFlag';
  type: 'action';
  unsanitizedApiName: 'raise-airworthiness-flag';
  osdkMetadata: typeof $osdkMetadata;
}

export const raiseAirworthinessFlag: raiseAirworthinessFlag = {
  apiName: 'raiseAirworthinessFlag',
  type: 'action',
  unsanitizedApiName: 'raise-airworthiness-flag',
  osdkMetadata: $osdkMetadata,
};
