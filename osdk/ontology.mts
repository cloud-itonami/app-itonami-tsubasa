import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFareRecord = defineObject({
  apiName: "FareRecord",
  displayName: "Fare Record",
  pluralDisplayName: "Fare Records",
  description: "A single fare option discovered by tsubasa search, enriched with true total cost (fare + checked-bag fee) and CO₂ estimate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    airlineCode: str(),
    originCode: str(),
    destinationCode: str(),
    departureDate: ts(),
    baseFareUsd: dbl(),
    checkedBagFeeUsd: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoutePlan = defineObject({
  apiName: "RoutePlan",
  displayName: "Route Plan",
  pluralDisplayName: "Route Plans",
  description: "An origin–destination–date search envelope that groups ranked fare options and carries the compare summary (cheapest, greenest, fastest).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originCode: str(),
    destinationCode: str(),
    searchDate: ts(),
    rankAlgorithm: str(),
    totalOptionsFound: int(),
    cheapestOptionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFareDigest = defineObject({
  apiName: "FareDigest",
  displayName: "Fare Digest",
  pluralDisplayName: "Fare Digests",
  description: "A summarized digest of fare options for a route plan, produced by the digest method for downstream reporting and agent consumption.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePlanId: str(),
    summaryText: str(),
    averageCo2Kg: dbl(),
    minTrueTotalCostUsd: dbl(),
    maxTrueTotalCostUsd: dbl(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialSignal = defineObject({
  apiName: "SocialSignal",
  displayName: "Social Signal",
  pluralDisplayName: "Social Signals",
  description: "An ingested social media signal (post, mention, or trend) that may influence fare demand or route popularity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    postText: str(),
    detectedRouteHint: str(),
    engagementScore: dbl(),
    ingestedAt: ts(),
    processed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityRecord = defineObject({
  apiName: "IdentityRecord",
  displayName: "Identity Record",
  pluralDisplayName: "Identity Records",
  description: "A privacy-preserving identity token record used for session-scoped search without persistent user tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tokenHash: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    rotated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOpenFlightsSnapshot = defineObject({
  apiName: "OpenFlightsSnapshot",
  displayName: "OpenFlights Snapshot",
  pluralDisplayName: "OpenFlights Snapshots",
  description: "A point-in-time snapshot of OpenFlights route and airport data used to enrich fare search with route topology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotDate: ts(),
    airportCount: int(),
    routeCount: int(),
    sourceUrl: str(),
    refreshedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRoutePlanContainsFareRecord = defineLink({
  apiName: "routePlanContainsFareRecord",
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

export const linkRoutePlanHasFareDigest = defineLink({
  apiName: "routePlanHasFareDigest",
  one: {
    object: objRoutePlan,
    metadata: {
      apiName: "fareDigests",
      displayName: "fareDigests",
      pluralDisplayName: "fareDigests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareDigest,
    metadata: {
      apiName: "routePlan",
      displayName: "routePlan",
      pluralDisplayName: "routePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialSignalHintsRoutePlan = defineLink({
  apiName: "socialSignalHintsRoutePlan",
  one: {
    object: objSocialSignal,
    metadata: {
      apiName: "hintedRoutePlans",
      displayName: "hintedRoutePlans",
      pluralDisplayName: "hintedRoutePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoutePlan,
    metadata: {
      apiName: "socialSignal",
      displayName: "socialSignal",
      pluralDisplayName: "socialSignal",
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

export const linkOpenFlightsSnapshotEnrichesRoutePlan = defineLink({
  apiName: "openFlightsSnapshotEnrichesRoutePlan",
  one: {
    object: objOpenFlightsSnapshot,
    metadata: {
      apiName: "enrichedRoutePlans",
      displayName: "enrichedRoutePlans",
      pluralDisplayName: "enrichedRoutePlans",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "tsubasaFareDiscoveryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tsubasaFareDiscoveryGovernedRecords",
      displayName: "tsubasaFareDiscoveryGovernedRecords",
      pluralDisplayName: "tsubasaFareDiscoveryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tsubasaFareDiscoveryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tsubasaFareDiscoveryDomainItems",
      displayName: "tsubasaFareDiscoveryDomainItems",
      pluralDisplayName: "tsubasaFareDiscoveryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSearchAndRankFares = defineCreateObjectAction({
  objectType: objRoutePlan,
  apiName: "search-and-rank-fares",
  displayName: "Search and Rank Fares",
  description: "Executes a fare search for an origin–destination–date query, ranks results by true total cost, and flags the cheapest, greenest, and fastest options.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originCode: reqStr(),
    destinationCode: reqStr(),
    searchDate: reqTs(),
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
  description: "Produces a summarized digest of all fare options within a route plan, including average CO₂ and cost range.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePlanId: reqStr(),
    summaryText: reqStr(),
    averageCo2Kg: reqDbl(),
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
  description: "Ingests a social media signal, extracts route hints, and computes an initial engagement score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    postText: reqStr(),
    detectedRouteHint: reqStr(),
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
  description: "Issues a new identity token, invalidates the previous one, and enforces the egress-permitted posture check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tokenHash: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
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
  description: "Pulls the latest OpenFlights airport and route data and creates a new timestamped snapshot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotDate: reqTs(),
    airportCount: reqInt(),
    routeCount: reqInt(),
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
  description: "Removes affiliate and tracking query parameters from the onward booking link, enforcing the Skyscanner inversion commitment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    airlineCode: reqStr(),
    originCode: reqStr(),
    destinationCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
