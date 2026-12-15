import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GroundOperation } from './GroundOperation.js';
import type { GseMaintenanceRecord } from './GseMaintenanceRecord.js';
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

export namespace WarehouseZone {
  export type PropertyKeys =
    | 'active'
    | 'capacityKg'
    | 'createdAt'
    | 'currentLoadKg'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'operationId'
    | 'updatedAt'
    | 'validationDigest'
    | 'zoneId'
    | 'zoneName';

  export interface Links {
    readonly maintenanceRecords: GseMaintenanceRecord.ObjectSet;
    readonly operations: $SingleLinkAccessor<GroundOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Active'
     */
    readonly active: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapacityKg'
     */
    readonly capacityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentLoadKg'
     */
    readonly currentLoadKg: $PropType['double'] | undefined;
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
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ZoneId'
     */
    readonly zoneId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ZoneName'
     */
    readonly zoneName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WarehouseZone, WarehouseZone.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WarehouseZone.Props = keyof WarehouseZone.Props,
  > = $Osdk.Instance<WarehouseZone, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WarehouseZone.Props = keyof WarehouseZone.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WarehouseZone extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WarehouseZone';
  primaryKeyApiName: 'zoneId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WarehouseZone.ObjectSet;
    props: WarehouseZone.Props;
    linksType: WarehouseZone.Links;
    strictProps: WarehouseZone.StrictProps;
    requiredProps: 'zoneId';
    apiName: 'WarehouseZone';
    description: 'A physical zone within the cargo warehouse used for staging, sorting, or storage.';
    displayName: 'Warehouse Zone';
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
      maintenanceRecords: $ObjectMetadata.Link<GseMaintenanceRecord, true>;
      operations: $ObjectMetadata.Link<GroundOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'zoneId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Active'
       */
      active: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapacityKg'
       */
      capacityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentLoadKg'
       */
      currentLoadKg: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ZoneId'
       */
      zoneId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ZoneName'
       */
      zoneName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WarehouseZone';
    status: 'ACTIVE';
    titleProperty: 'zoneId';
    type: 'object';
    visibility: undefined;
  };
}

export const WarehouseZone = {
  type: 'object',
  apiName: 'WarehouseZone',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'zoneId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WarehouseZone',
  },
} satisfies WarehouseZone & { internalDoNotUseMetadata: { rid: string } } as WarehouseZone;
