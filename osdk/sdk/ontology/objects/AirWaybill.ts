import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CargoManifest } from './CargoManifest.js';
import type { GroundOperation } from './GroundOperation.js';
import type { AirworthinessFlag } from './AirworthinessFlag.js';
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

export namespace AirWaybill {
  export type PropertyKeys =
    | 'awbId'
    | 'carrierCode'
    | 'consignmentStatus'
    | 'createdAt'
    | 'dangerousGoodsFlag'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuedAt'
    | 'manifestId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly flags: AirworthinessFlag.ObjectSet;
    readonly manifests: $SingleLinkAccessor<CargoManifest>;
    readonly operations: GroundOperation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AwbId'
     */
    readonly awbId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CarrierCode'
     */
    readonly carrierCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsignmentStatus'
     */
    readonly consignmentStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DangerousGoodsFlag'
     */
    readonly dangerousGoodsFlag: $PropType['boolean'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AirWaybill, AirWaybill.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AirWaybill.Props = keyof AirWaybill.Props,
  > = $Osdk.Instance<AirWaybill, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AirWaybill.Props = keyof AirWaybill.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AirWaybill extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AirWaybill';
  primaryKeyApiName: 'awbId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AirWaybill.ObjectSet;
    props: AirWaybill.Props;
    linksType: AirWaybill.Links;
    strictProps: AirWaybill.StrictProps;
    requiredProps: 'awbId';
    apiName: 'AirWaybill';
    description: 'An AWB (air waybill) record governing the legal transport contract for cargo.';
    displayName: 'Air Waybill';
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
      flags: $ObjectMetadata.Link<AirworthinessFlag, true>;
      manifests: $ObjectMetadata.Link<CargoManifest, false>;
      operations: $ObjectMetadata.Link<GroundOperation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'awbId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AwbId'
       */
      awbId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CarrierCode'
       */
      carrierCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsignmentStatus'
       */
      consignmentStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DangerousGoodsFlag'
       */
      dangerousGoodsFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AirWaybill';
    status: 'ACTIVE';
    titleProperty: 'awbId';
    type: 'object';
    visibility: undefined;
  };
}

export const AirWaybill = {
  type: 'object',
  apiName: 'AirWaybill',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'awbId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AirWaybill',
  },
} satisfies AirWaybill & { internalDoNotUseMetadata: { rid: string } } as AirWaybill;
