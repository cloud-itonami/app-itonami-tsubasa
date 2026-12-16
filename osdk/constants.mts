export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsubasa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsubasa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsubasafarediscovery" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsubasa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsubasa Flight Fare Discovery Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the tsubasa flight-route and fare meta-search commons, covering fare records, route plans, social signals, identity tokens, and OpenFlights snapshots with affiliate-strip and CO₂" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tsubasaFareDiscoveryToRepositoryAnchor",
    "fromObject": "FareRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tsubasaFareDiscoveryToCanonicalParent",
    "fromObject": "FareRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/tsubasa-fare-discovery-osdk/1" as const;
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
  "FareDigest": "entityId",
  "SocialSignal": "entityId",
  "IdentityRecord": "entityId",
  "OpenFlightsSnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "search-and-rank-fares": {
    "objectType": "RoutePlan",
    "primaryKey": "entityId"
  },
  "generate-fare-digest": {
    "objectType": "FareDigest",
    "primaryKey": "entityId"
  },
  "ingest-social-signal": {
    "objectType": "SocialSignal",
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
