import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCargoManifest = defineObject({
  apiName: "CargoManifest",
  displayName: "Cargo Manifest",
  pluralDisplayName: "Cargo Manifests",
  description: "A cargo manifest record for an air freight shipment, tracking contents, weight, and routing.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    awbNumber: str(),
    totalWeightKg: dbl(),
    originAirport: str(),
    destinationAirport: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirWaybill = defineObject({
  apiName: "AirWaybill",
  displayName: "Air Waybill",
  pluralDisplayName: "Air Waybills",
  description: "An AWB (air waybill) record governing the legal transport contract for cargo.",
  primaryKeyPropertyApiName: "awbId",
  titlePropertyApiName: "awbId",
  implementsInterfaces: interfaceMapping,
  properties: {
    awbId: str(),
    carrierCode: str(),
    consignmentStatus: str(),
    dangerousGoodsFlag: bool(),
    issuedAt: ts(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGroundOperation = defineObject({
  apiName: "GroundOperation",
  displayName: "Ground Operation",
  pluralDisplayName: "Ground Operations",
  description: "A scheduled ground operation event such as loading, ramp handling, or warehouse processing.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    assignedDock: str(),
    completed: bool(),
    awbId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGseMaintenanceRecord = defineObject({
  apiName: "GseMaintenanceRecord",
  displayName: "GSE Maintenance Record",
  pluralDisplayName: "GSE Maintenance Records",
  description: "A maintenance procurement record for ground support equipment (GSE) with registered contractors.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    equipmentId: str(),
    contractorName: str(),
    estimatedCostUsd: dbl(),
    dueDate: ts(),
    completed: bool(),
    zoneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirworthinessFlag = defineObject({
  apiName: "AirworthinessFlag",
  displayName: "Airworthiness Flag",
  pluralDisplayName: "Airworthiness Flags",
  description: "A flag raised when weight-and-balance, dangerous goods, or airworthiness concerns are detected.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    flagType: str(),
    severity: str(),
    raisedAt: ts(),
    resolved: bool(),
    awbId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWarehouseZone = defineObject({
  apiName: "WarehouseZone",
  displayName: "Warehouse Zone",
  pluralDisplayName: "Warehouse Zones",
  description: "A physical zone within the cargo warehouse used for staging, sorting, or storage.",
  primaryKeyPropertyApiName: "zoneId",
  titlePropertyApiName: "zoneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    zoneId: str(),
    zoneName: str(),
    capacityKg: dbl(),
    currentLoadKg: dbl(),
    active: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkManifestHasWaybill = defineLink({
  apiName: "manifestHasWaybill",
  one: {
    object: objCargoManifest,
    metadata: {
      apiName: "waybills",
      displayName: "waybills",
      pluralDisplayName: "waybills",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirWaybill,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkWaybillTriggersOperation = defineLink({
  apiName: "waybillTriggersOperation",
  one: {
    object: objAirWaybill,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGroundOperation,
    metadata: {
      apiName: "waybills",
      displayName: "waybills",
      pluralDisplayName: "waybills",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "awbId",
});

export const linkOperationUsesZone = defineLink({
  apiName: "operationUsesZone",
  one: {
    object: objGroundOperation,
    metadata: {
      apiName: "zones",
      displayName: "zones",
      pluralDisplayName: "zones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWarehouseZone,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkWaybillRaisesFlag = defineLink({
  apiName: "waybillRaisesFlag",
  one: {
    object: objAirWaybill,
    metadata: {
      apiName: "flags",
      displayName: "flags",
      pluralDisplayName: "flags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirworthinessFlag,
    metadata: {
      apiName: "waybills",
      displayName: "waybills",
      pluralDisplayName: "waybills",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "awbId",
});

export const linkZoneRequiresMaintenance = defineLink({
  apiName: "zoneRequiresMaintenance",
  one: {
    object: objWarehouseZone,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGseMaintenanceRecord,
    metadata: {
      apiName: "zones",
      displayName: "zones",
      pluralDisplayName: "zones",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "zoneId",
});

export const actionRegisterCargoManifest = defineCreateObjectAction({
  objectType: objCargoManifest,
  apiName: "register-cargo-manifest",
  displayName: "Register Cargo Manifest",
  description: "Create a new cargo manifest record with weight, routing, and AWB linkage.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    awbNumber: reqStr(),
    totalWeightKg: reqDbl(),
    originAirport: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleGroundOperation = defineCreateObjectAction({
  objectType: objGroundOperation,
  apiName: "schedule-ground-operation",
  displayName: "Schedule Ground Operation",
  description: "Schedule a new ground operation event with dock assignment and timing.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseAirworthinessFlag = defineCreateObjectAction({
  objectType: objAirworthinessFlag,
  apiName: "raise-airworthiness-flag",
  displayName: "Raise Airworthiness Flag",
  description: "Flag a weight-and-balance, dangerous goods, or airworthiness concern on a shipment.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    flagType: reqStr(),
    severity: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcureGseMaintenance = defineCreateObjectAction({
  objectType: objGseMaintenanceRecord,
  apiName: "procure-gse-maintenance",
  displayName: "Procure GSE Maintenance",
  description: "Initiate a maintenance procurement record with a registered contractor.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    equipmentId: reqStr(),
    contractorName: reqStr(),
    estimatedCostUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteGroundOperation = defineCreateObjectAction({
  objectType: objGroundOperation,
  apiName: "complete-ground-operation",
  displayName: "Complete Ground Operation",
  description: "Mark a ground operation as completed and update zone load metrics.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
