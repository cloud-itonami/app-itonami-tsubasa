<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tsubasa — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tsubasa-v1`
- **Display Name**: Tsubasa Flight Fare Discovery Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tsubasaFareDiscoveryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tsubasaFareDiscoveryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FareRecord` (PK: `entityId`) — A single fare option discovered by tsubasa search, enriched with true total cost (fare + checked-bag fee) and CO₂ estimate.
- `RoutePlan` (PK: `entityId`) — An origin–destination–date search envelope that groups ranked fare options and carries the compare summary (cheapest, greenest, fastest).
- `FareDigest` (PK: `entityId`) — A summarized digest of fare options for a route plan, produced by the digest method for downstream reporting and agent consumption.
- `SocialSignal` (PK: `entityId`) — An ingested social media signal (post, mention, or trend) that may influence fare demand or route popularity.
- `IdentityRecord` (PK: `entityId`) — A privacy-preserving identity token record used for session-scoped search without persistent user tracking.
- `OpenFlightsSnapshot` (PK: `entityId`) — A point-in-time snapshot of OpenFlights route and airport data used to enrich fare search with route topology.
