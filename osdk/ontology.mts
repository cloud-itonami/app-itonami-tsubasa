import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tsubasa under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFareRecord = defineObject({
  apiName: "FareRecord",
  displayName: "Fare Record",
  pluralDisplayName: "Fare Records",
  description: "A single fare option returned by the tsubasa meta-search, ranked by true total cost (fare + checked-bag fee) rather than headline price.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    headlineFare: dbl(),
    checkedBagFee: dbl(),
    trueTotalCost: dbl(),
    co2EmissionsKg: dbl(),
    airlineCode: str(),
    bookingUrl: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoutePlan = defineObject({
  apiName: "RoutePlan",
  displayName: "Route Plan",
  pluralDisplayName: "Route Plans",
  description: "An origin-destination-date search plan that produces ranked fare options; tsubasa plans routes but never transacts bookings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originCode: str(),
    destinationCode: str(),
    departureDate: ts(),
    tripType: str(),
    passengerCount: int(),
    searchStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialSignal = defineObject({
  apiName: "SocialSignal",
  displayName: "Social Signal",
  pluralDisplayName: "Social Signals",
  description: "An ingested social media post or signal used to enrich fare context, such as route popularity or airline reputation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    postContent: str(),
    sentimentScore: dbl(),
    engagementCount: int(),
    ingestedAt: ts(),
    isRelevant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFareDigest = defineObject({
  apiName: "FareDigest",
  displayName: "Fare Digest",
  pluralDisplayName: "Fare Digests",
  description: "A periodic digest summarizing fare trends and anomalies across multiple route plans for a given time window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    digestDate: ts(),
    totalRoutesScanned: int(),
    averageTrueTotalCost: dbl(),
    lowestFareFound: dbl(),
    anomalyCount: int(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityRecord = defineObject({
  apiName: "IdentityRecord",
  displayName: "Identity Record",
  pluralDisplayName: "Identity Records",
  description: "A privacy-preserving identity token used by tsubasa to maintain session continuity without tracking searchers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    anonymousId: str(),
    sessionDurationMinutes: int(),
    isRevoked: bool(),
    lastUsedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOpenFlightsSnapshot = defineObject({
  apiName: "OpenFlightsSnapshot",
  displayName: "OpenFlights Snapshot",
  pluralDisplayName: "OpenFlights Snapshots",
  description: "A cached snapshot of OpenFlights airport and airline reference data used for route validation and enrichment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceVersion: str(),
    airportCount: int(),
    airlineCount: int(),
    isCurrent: bool(),
    fetchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRoutePlanHasFareRecords = defineLink({
  apiName: "routePlanHasFareRecords",
  one: {
    object: objRoutePlan,
    metadata: {
      apiName: "fareRecords",
      displayName: "fareRecords",
      pluralDisplayName: "fareRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareRecord,
    metadata: {
      apiName: "routePlan",
      displayName: "routePlan",
      pluralDisplayName: "routePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFareRecordEnrichedBySocialSignal = defineLink({
  apiName: "fareRecordEnrichedBySocialSignal",
  one: {
    object: objSocialSignal,
    metadata: {
      apiName: "enrichedFareRecords",
      displayName: "enrichedFareRecords",
      pluralDisplayName: "enrichedFareRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareRecord,
    metadata: {
      apiName: "socialSignal",
      displayName: "socialSignal",
      pluralDisplayName: "socialSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutePlanAggregatedIntoDigest = defineLink({
  apiName: "routePlanAggregatedIntoDigest",
  one: {
    object: objRoutePlan,
    metadata: {
      apiName: "aggregatedRoutePlans",
      displayName: "aggregatedRoutePlans",
      pluralDisplayName: "aggregatedRoutePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareDigest,
    metadata: {
      apiName: "fareDigest",
      displayName: "fareDigest",
      pluralDisplayName: "fareDigest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityRecordAuthorizesRoutePlan = defineLink({
  apiName: "identityRecordAuthorizesRoutePlan",
  one: {
    object: objIdentityRecord,
    metadata: {
      apiName: "authorizedRoutePlans",
      displayName: "authorizedRoutePlans",
      pluralDisplayName: "authorizedRoutePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoutePlan,
    metadata: {
      apiName: "identityRecord",
      displayName: "identityRecord",
      pluralDisplayName: "identityRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOpenFlightsSnapshotValidatesRoutePlan = defineLink({
  apiName: "openFlightsSnapshotValidatesRoutePlan",
  one: {
    object: objOpenFlightsSnapshot,
    metadata: {
      apiName: "validatedRoutePlans",
      displayName: "validatedRoutePlans",
      pluralDisplayName: "validatedRoutePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoutePlan,
    metadata: {
      apiName: "openFlightsSnapshot",
      displayName: "openFlightsSnapshot",
      pluralDisplayName: "openFlightsSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSearchAndRankFares = defineCreateObjectAction({
  objectType: objRoutePlan,
  apiName: "search-and-rank-fares",
  displayName: "Search and Rank Fares",
  description: "Initiates a fare search for the given origin-destination-date, retrieves options from the search provider, and ranks them by true total cost, greenest, and fastest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originCode: reqStr(),
    destinationCode: reqStr(),
    departureDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestSocialSignal = defineCreateObjectAction({
  objectType: objSocialSignal,
  apiName: "ingest-social-signal",
  displayName: "Ingest Social Signal",
  description: "Ingests a social media post into the ontology, classifies relevance, and computes sentiment score for potential fare enrichment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    postContent: reqStr(),
    sentimentScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateFareDigest = defineCreateObjectAction({
  objectType: objFareDigest,
  apiName: "generate-fare-digest",
  displayName: "Generate Fare Digest",
  description: "Aggregates all completed route plans within a time window into a digest, computing averages, anomalies, and trend summaries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    digestDate: reqTs(),
    totalRoutesScanned: reqInt(),
    averageTrueTotalCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateIdentityToken = defineCreateObjectAction({
  objectType: objIdentityRecord,
  apiName: "rotate-identity-token",
  displayName: "Rotate Identity Token",
  description: "Creates a new anonymous identity token and revokes the previous one, maintaining session continuity without persistent tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    anonymousId: reqStr(),
    sessionDurationMinutes: reqInt(),
    isRevoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshOpenflightsSnapshot = defineCreateObjectAction({
  objectType: objOpenFlightsSnapshot,
  apiName: "refresh-openflights-snapshot",
  displayName: "Refresh OpenFlights Snapshot",
  description: "Fetches the latest OpenFlights airport and airline reference data, validates integrity, and marks the new snapshot as current.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceVersion: reqStr(),
    airportCount: reqInt(),
    airlineCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStripAffiliateParams = defineCreateObjectAction({
  objectType: objFareRecord,
  apiName: "strip-affiliate-params",
  displayName: "Strip Affiliate Parameters",
  description: "Removes all affiliate and tracking parameters from the booking URL, ensuring the link points directly to the airline's own booking page.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    headlineFare: reqDbl(),
    checkedBagFee: reqDbl(),
    trueTotalCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
