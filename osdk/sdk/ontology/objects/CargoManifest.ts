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

export namespace CargoManifest {
  export type PropertyKeys =
    | 'awbNumber'
    | 'createdAt'
    | 'destinationAirport'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'manifestId'
    | 'originAirport'
    | 'totalWeightKg'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly waybills: AirWaybill.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AwbNumber'
     */
    readonly awbNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationAirport'
     */
    readonly destinationAirport: $PropType['string'] | undefined;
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
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OriginAirport'
     */
    readonly originAirport: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWeightKg'
     */
    readonly totalWeightKg: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CargoManifest, CargoManifest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CargoManifest.Props = keyof CargoManifest.Props,
  > = $Osdk.Instance<CargoManifest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CargoManifest.Props = keyof CargoManifest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CargoManifest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CargoManifest';
  primaryKeyApiName: 'manifestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CargoManifest.ObjectSet;
    props: CargoManifest.Props;
    linksType: CargoManifest.Links;
    strictProps: CargoManifest.StrictProps;
    requiredProps: 'manifestId';
    apiName: 'CargoManifest';
    description: 'A cargo manifest record for an air freight shipment, tracking contents, weight, and routing.';
    displayName: 'Cargo Manifest';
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
      waybills: $ObjectMetadata.Link<AirWaybill, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'manifestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AwbNumber'
       */
      awbNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationAirport'
       */
      destinationAirport: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginAirport'
       */
      originAirport: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWeightKg'
       */
      totalWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.CargoManifest';
    status: 'ACTIVE';
    titleProperty: 'manifestId';
    type: 'object';
    visibility: undefined;
  };
}

export const CargoManifest = {
  type: 'object',
  apiName: 'CargoManifest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'manifestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CargoManifest',
  },
} satisfies CargoManifest & { internalDoNotUseMetadata: { rid: string } } as CargoManifest;
