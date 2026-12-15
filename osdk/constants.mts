export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5120" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-512-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aircargogroundops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5120" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air Cargo Ground Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5120 freight air transport ground logistics scheduling, covering cargo manifests, AWB records, warehouse/ramp operations, GSE maintenance, and airworthiness compliance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/air-cargo-ground-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CargoManifest": "manifestId",
  "AirWaybill": "awbId",
  "GroundOperation": "operationId",
  "GseMaintenanceRecord": "maintenanceId",
  "AirworthinessFlag": "flagId",
  "WarehouseZone": "zoneId"
} as const;
export const ACTION_BINDINGS = {
  "register-cargo-manifest": {
    "objectType": "CargoManifest",
    "primaryKey": "manifestId"
  },
  "schedule-ground-operation": {
    "objectType": "GroundOperation",
    "primaryKey": "operationId"
  },
  "raise-airworthiness-flag": {
    "objectType": "AirworthinessFlag",
    "primaryKey": "flagId"
  },
  "procure-gse-maintenance": {
    "objectType": "GseMaintenanceRecord",
    "primaryKey": "maintenanceId"
  },
  "complete-ground-operation": {
    "objectType": "GroundOperation",
    "primaryKey": "operationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
