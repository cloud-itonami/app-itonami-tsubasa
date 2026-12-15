export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsubasa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsubasa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsubasaflightfareontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsubasa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsubasa Flight Fare Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the tsubasa flight-route and fare discovery commons, modelling fare search, route planning, CO₂ ranking, and social signal ingestion without any booking or tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tsubasa-flight-fare-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FareRecord": "entityId",
  "RoutePlan": "entityId",
  "SocialSignal": "entityId",
  "FareDigest": "entityId",
  "IdentityRecord": "entityId",
  "OpenFlightsSnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "search-and-rank-fares": {
    "objectType": "RoutePlan",
    "primaryKey": "entityId"
  },
  "ingest-social-signal": {
    "objectType": "SocialSignal",
    "primaryKey": "entityId"
  },
  "generate-fare-digest": {
    "objectType": "FareDigest",
    "primaryKey": "entityId"
  },
  "rotate-identity-token": {
    "objectType": "IdentityRecord",
    "primaryKey": "entityId"
  },
  "refresh-openflights-snapshot": {
    "objectType": "OpenFlightsSnapshot",
    "primaryKey": "entityId"
  },
  "strip-affiliate-params": {
    "objectType": "FareRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
