import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AirWaybill } from './AirWaybill.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AirworthinessFlag {
  export type PropertyKeys =
    | 'awbId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flagId'
    | 'flagType'
    | 'governanceStatus'
    | 'raisedAt'
    | 'resolved'
    | 'severity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly waybills: $SingleLinkAccessor<AirWaybill>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AwbId'
     */
    readonly awbId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlagId'
     */
    readonly flagId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FlagType'
     */
    readonly flagType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RaisedAt'
     */
    readonly raisedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Resolved'
     */
    readonly resolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Severity'
     */
    readonly severity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AirworthinessFlag, AirworthinessFlag.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AirworthinessFlag.Props = keyof AirworthinessFlag.Props,
  > = $Osdk.Instance<AirworthinessFlag, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AirworthinessFlag.Props = keyof AirworthinessFlag.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AirworthinessFlag extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AirworthinessFlag';
  primaryKeyApiName: 'flagId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AirworthinessFlag.ObjectSet;
    props: AirworthinessFlag.Props;
    linksType: AirworthinessFlag.Links;
    strictProps: AirworthinessFlag.StrictProps;
    requiredProps: 'flagId';
    apiName: 'AirworthinessFlag';
    description: 'A flag raised when weight-and-balance, dangerous goods, or airworthiness concerns are detected.';
    displayName: 'Airworthiness Flag';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      waybills: $ObjectMetadata.Link<AirWaybill, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'flagId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AwbId'
       */
      awbId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlagId'
       */
      flagId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlagType'
       */
      flagType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RaisedAt'
       */
      raisedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Resolved'
       */
      resolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Severity'
       */
      severity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AirworthinessFlag';
    status: 'ACTIVE';
    titleProperty: 'flagId';
    type: 'object';
    visibility: undefined;
  };
}

export const AirworthinessFlag = {
  type: 'object',
  apiName: 'AirworthinessFlag',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'flagId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AirworthinessFlag',
  },
} satisfies AirworthinessFlag & { internalDoNotUseMetadata: { rid: string } } as AirworthinessFlag;
