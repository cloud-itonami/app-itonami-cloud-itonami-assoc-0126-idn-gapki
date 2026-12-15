export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-0126-idn-gapki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-01-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gapkipalmoilassociation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc0126IdnGa" as const;
export const ONTOLOGY_DISPLAY_NAME = "GAPKI Palm Oil Association Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Indonesian Palm Oil Association (GAPKI) industry rule and compliance history catalog aligned to ISIC 0126 (growing of oleaginous fruits)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gapki-palm-oil-association-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssociationMember": "entityId",
  "IndustryRegulation": "entityId",
  "ComplianceFact": "entityId",
  "PlantationRegion": "entityId",
  "ExportShipment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-association-member": {
    "objectType": "AssociationMember",
    "primaryKey": "entityId"
  },
  "record-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "update-plantation-region": {
    "objectType": "PlantationRegion",
    "primaryKey": "entityId"
  },
  "log-export-shipment": {
    "objectType": "ExportShipment",
    "primaryKey": "entityId"
  },
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
