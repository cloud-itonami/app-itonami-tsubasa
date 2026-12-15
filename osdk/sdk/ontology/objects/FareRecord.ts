import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RoutePlan } from './RoutePlan.js';
import type { SocialSignal } from './SocialSignal.js';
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

export namespace FareRecord {
  export type PropertyKeys =
    | 'airlineCode'
    | 'bookingUrl'
    | 'checkedBagFee'
    | 'co2EmissionsKg'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'headlineFare'
    | 'trueTotalCost'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly routePlan: $SingleLinkAccessor<RoutePlan>;
    readonly socialSignal: $SingleLinkAccessor<SocialSignal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AirlineCode'
     */
    readonly airlineCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BookingUrl'
     */
    readonly bookingUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckedBagFee'
     */
    readonly checkedBagFee: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Co2EmissionsKg'
     */
    readonly co2EmissionsKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'HeadlineFare'
     */
    readonly headlineFare: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrueTotalCost'
     */
    readonly trueTotalCost: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FareRecord, FareRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FareRecord.Props = keyof FareRecord.Props,
  > = $Osdk.Instance<FareRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FareRecord.Props = keyof FareRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FareRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FareRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FareRecord.ObjectSet;
    props: FareRecord.Props;
    linksType: FareRecord.Links;
    strictProps: FareRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FareRecord';
    description: 'A single fare option returned by the tsubasa meta-search, ranked by true total cost (fare + checked-bag fee) rather than headline price.';
    displayName: 'Fare Record';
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
      routePlan: $ObjectMetadata.Link<RoutePlan, false>;
      socialSignal: $ObjectMetadata.Link<SocialSignal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AirlineCode'
       */
      airlineCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BookingUrl'
       */
      bookingUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckedBagFee'
       */
      checkedBagFee: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Co2EmissionsKg'
       */
      co2EmissionsKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HeadlineFare'
       */
      headlineFare: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrueTotalCost'
       */
      trueTotalCost: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.FareRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FareRecord = {
  type: 'object',
  apiName: 'FareRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FareRecord',
  },
} satisfies FareRecord & { internalDoNotUseMetadata: { rid: string } } as FareRecord;
