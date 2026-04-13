import { gql } from '@apollo/client';
import type * as ApolloReactCommon from '@apollo/client/react';
import * as ApolloReactHooks from '@apollo/client/react';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

/** Average dots score aggregated by age bucket */
export type AgeStrength = {
  __typename?: 'AgeStrength';
  ageBucket: Scalars['Int']['output'];
  avgDots?: Maybe<Scalars['Float']['output']>;
  count: Scalars['Int']['output'];
  equipment?: Maybe<Equipment>;
  sex?: Maybe<Sex>;
};

/** Represents a person who competes in powerlifting competitions. */
export type Athlete = {
  __typename?: 'Athlete';
  /** The lifter's age at the time of competition, if known */
  age?: Maybe<Scalars['Float']['output']>;
  /** The age class in which the lifter falls, if known */
  ageClass?: Maybe<Scalars['String']['output']>;
  /** The birth year class in which the lifter falls, if known */
  birthYearClass?: Maybe<Scalars['String']['output']>;
  /** The lifter's home country, if known */
  country?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  /** All lifts/meet results for this athlete */
  lifts: Array<Lift>;
  /** The full name of the lifter (may include a #number for disambiguation) */
  name: Scalars['String']['output'];
  /** The sex category in which the lifter competed (M, F, or Mx) */
  sex: Sex;
  /** The lifter's home state/province/region, if known */
  state?: Maybe<Scalars['String']['output']>;
};

/** Pre-aggregated totals by bodyweight bucket for scatter/histogram charts */
export type BodyweightAggregate = {
  __typename?: 'BodyweightAggregate';
  avgTotal?: Maybe<Scalars['Float']['output']>;
  bodyweightBucket: Scalars['Float']['output'];
  count: Scalars['Int']['output'];
  equipment?: Maybe<Equipment>;
  medianTotal?: Maybe<Scalars['Float']['output']>;
  sex?: Maybe<Sex>;
};

/** Distribution of career length (years active) across lifters */
export type CareerLength = {
  __typename?: 'CareerLength';
  lifterCount: Scalars['Int']['output'];
  yearsActive: Scalars['Int']['output'];
};

/** Sport growth metrics by year */
export type CompetitorGrowth = {
  __typename?: 'CompetitorGrowth';
  totalEntries: Scalars['Int']['output'];
  uniqueLifters: Scalars['Int']['output'];
  year: Scalars['Int']['output'];
};

export type CountrySortOrder =
  | 'ASC'
  | 'DESC';

/** Average strength metrics aggregated by lifter's home country */
export type CountryStrength = {
  __typename?: 'CountryStrength';
  avgDots?: Maybe<Scalars['Float']['output']>;
  avgTotal?: Maybe<Scalars['Float']['output']>;
  count: Scalars['Int']['output'];
  country: Scalars['String']['output'];
  medianDots?: Maybe<Scalars['Float']['output']>;
};

/** The equipment category under which the lifts were performed */
export type Equipment =
  | 'Multi_ply'
  | 'Raw'
  | 'Single_ply'
  | 'Straps'
  | 'Unlimited'
  | 'Wraps';

/** Average dots score aggregated by equipment and weight class */
export type EquipmentStrength = {
  __typename?: 'EquipmentStrength';
  avgDots?: Maybe<Scalars['Float']['output']>;
  count: Scalars['Int']['output'];
  equipment: Equipment;
  sex?: Maybe<Sex>;
  weightClassKg: Scalars['String']['output'];
};

/** The type of competition that the lifter entered */
export type Event =
  | 'B'
  | 'BD'
  | 'D'
  | 'S'
  | 'SB'
  | 'SBD'
  | 'SD';

/** Federation participation count for bar charts */
export type FederationCount = {
  __typename?: 'FederationCount';
  count: Scalars['Int']['output'];
  federation: Scalars['String']['output'];
};

/** Top lifter entry for leaderboard/bar charts */
export type LeaderboardEntry = {
  __typename?: 'LeaderboardEntry';
  bodyweightKg?: Maybe<Scalars['Float']['output']>;
  date?: Maybe<Scalars['String']['output']>;
  dots?: Maybe<Scalars['Float']['output']>;
  equipment?: Maybe<Equipment>;
  meetName?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  sex?: Maybe<Sex>;
  total: Scalars['Float']['output'];
  wilks?: Maybe<Scalars['Float']['output']>;
};

/** A single lift performance record */
export type Lift = {
  __typename?: 'Lift';
  /** The age of the lifter on the start date of the meet. Approximate ages end in .5 */
  age?: Maybe<Scalars['Float']['output']>;
  /** The age class in which the lifter competed (e.g., 40-45) */
  ageClass?: Maybe<Scalars['String']['output']>;
  bench1Kg?: Maybe<Scalars['Float']['output']>;
  bench2Kg?: Maybe<Scalars['Float']['output']>;
  bench3Kg?: Maybe<Scalars['Float']['output']>;
  bench4Kg?: Maybe<Scalars['Float']['output']>;
  /** Maximum of the first three successful bench attempts */
  best3BenchKg?: Maybe<Scalars['Float']['output']>;
  /** Maximum of the first three successful deadlift attempts */
  best3DeadliftKg?: Maybe<Scalars['Float']['output']>;
  /** Maximum of the first three successful squat attempts */
  best3SquatKg?: Maybe<Scalars['Float']['output']>;
  /** The birth year class in which the lifter falls (e.g., 40-49) */
  birthYearClass?: Maybe<Scalars['String']['output']>;
  /** The recorded bodyweight of the lifter at the time of competition (kg) */
  bodyweightKg?: Maybe<Scalars['Float']['output']>;
  /** The home country of the lifter */
  country?: Maybe<Scalars['String']['output']>;
  /** The start date of the meet in ISO 8601 format (YYYY-MM-DD) */
  date: Scalars['String']['output'];
  deadlift1Kg?: Maybe<Scalars['Float']['output']>;
  deadlift2Kg?: Maybe<Scalars['Float']['output']>;
  deadlift3Kg?: Maybe<Scalars['Float']['output']>;
  deadlift4Kg?: Maybe<Scalars['Float']['output']>;
  /** Free-form text describing the division of competition */
  division?: Maybe<Scalars['String']['output']>;
  /** Dots points (updated Wilks formula, built against drug-tested Raw lifters) */
  dots?: Maybe<Scalars['Float']['output']>;
  /** The equipment category under which the lifts were performed */
  equipment: Equipment;
  /** The type of competition that the lifter entered */
  event: Event;
  /** The federation that hosted the meet */
  federation: Scalars['String']['output'];
  /** Glossbrenner points (used by GPC-affiliated federations) */
  glossbrenner?: Maybe<Scalars['Float']['output']>;
  /** IPF GL Points (expresses relative performance as a percentage) */
  goodlift?: Maybe<Scalars['Float']['output']>;
  id: Scalars['ID']['output'];
  /** The country in which the meet was held */
  meetCountry: Scalars['String']['output'];
  /** The name of the meet (excludes year and federation) */
  meetName: Scalars['String']['output'];
  /** The state/province in which the meet was held */
  meetState?: Maybe<Scalars['String']['output']>;
  /** The town in which the meet was held */
  meetTown?: Maybe<Scalars['String']['output']>;
  /** The name of the lifter in UTF-8 encoding */
  name: Scalars['String']['output'];
  /** The topmost federation that sanctioned the meet */
  parentFederation?: Maybe<Scalars['String']['output']>;
  /** The recorded place of the lifter (number, G, DQ, DD, or NS) */
  place: Scalars['String']['output'];
  /** Whether the meet was officially sanctioned */
  sanctioned?: Maybe<Scalars['String']['output']>;
  /** The sex category in which the lifter competed */
  sex: Sex;
  squat1Kg?: Maybe<Scalars['Float']['output']>;
  squat2Kg?: Maybe<Scalars['Float']['output']>;
  squat3Kg?: Maybe<Scalars['Float']['output']>;
  squat4Kg?: Maybe<Scalars['Float']['output']>;
  /** The home state/province of the lifter */
  state?: Maybe<Scalars['String']['output']>;
  /** Whether the lifter entered a drug-tested category */
  tested?: Maybe<Scalars['String']['output']>;
  /** Sum of Best3SquatKg, Best3BenchKg, and Best3DeadliftKg if all three were successful */
  totalKg?: Maybe<Scalars['Float']['output']>;
  /** The weight class in which the lifter competed (kg). Uses + suffix for minimums (e.g., 90+) */
  weightClassKg?: Maybe<Scalars['String']['output']>;
  /** Wilks points (most common formula for determining Best Lifter) */
  wilks?: Maybe<Scalars['Float']['output']>;
};

/** Lifter percentile ranking within a weight class and equipment category */
export type LifterPercentile = {
  __typename?: 'LifterPercentile';
  equipment: Equipment;
  percentile: Scalars['Float']['output'];
  rank: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
  weightClass: Scalars['String']['output'];
};

export type Meet = {
  __typename?: 'Meet';
  country: Scalars['String']['output'];
  date: Scalars['String']['output'];
  federation: Scalars['String']['output'];
  name: Scalars['String']['output'];
  parentFederation?: Maybe<Scalars['String']['output']>;
  sanctioned?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  town?: Maybe<Scalars['String']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  _empty?: Maybe<Scalars['String']['output']>;
};

export type Query = {
  __typename?: 'Query';
  careerLengthDistribution: Array<CareerLength>;
  competitorGrowthByYear: Array<CompetitorGrowth>;
  liftCountByFederation: Array<FederationCount>;
  lifterHistory: Array<Lift>;
  lifterPercentile?: Maybe<LifterPercentile>;
  lifts: Array<Lift>;
  sbdByBodyweight: Array<SbdDataPoint>;
  strengthByAge: Array<AgeStrength>;
  strengthByCountry: Array<CountryStrength>;
  strengthByEquipment: Array<EquipmentStrength>;
  strengthByRegion: Array<RegionStrength>;
  strengthByTestedStatus: Array<TestedStrength>;
  topLifters: Array<LeaderboardEntry>;
  totalByBodyweight: Array<BodyweightAggregate>;
  totalProgressionByYear: Array<YearlyAggregate>;
};


export type QueryLiftCountByFederationArgs = {
  dateMax?: InputMaybe<Scalars['String']['input']>;
  dateMin?: InputMaybe<Scalars['String']['input']>;
  equipment?: InputMaybe<Equipment>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  sex?: InputMaybe<Sex>;
};


export type QueryLifterHistoryArgs = {
  name: Scalars['String']['input'];
};


export type QueryLifterPercentileArgs = {
  equipment: Equipment;
  name: Scalars['String']['input'];
  weightClass: Scalars['String']['input'];
};


export type QueryLiftsArgs = {
  ageClass?: InputMaybe<Scalars['String']['input']>;
  ageMax?: InputMaybe<Scalars['Float']['input']>;
  ageMin?: InputMaybe<Scalars['Float']['input']>;
  bodyweightMax?: InputMaybe<Scalars['Float']['input']>;
  bodyweightMin?: InputMaybe<Scalars['Float']['input']>;
  dateMax?: InputMaybe<Scalars['String']['input']>;
  dateMin?: InputMaybe<Scalars['String']['input']>;
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sex?: InputMaybe<Sex>;
};


export type QuerySbdByBodyweightArgs = {
  bodyweightMax?: InputMaybe<Scalars['Float']['input']>;
  bodyweightMin?: InputMaybe<Scalars['Float']['input']>;
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sex?: InputMaybe<Sex>;
};


export type QueryStrengthByAgeArgs = {
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  sex?: InputMaybe<Sex>;
};


export type QueryStrengthByCountryArgs = {
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  minCount?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<CountrySortOrder>;
  sex?: InputMaybe<Sex>;
};


export type QueryStrengthByEquipmentArgs = {
  event?: InputMaybe<Event>;
  sex?: InputMaybe<Sex>;
};


export type QueryStrengthByRegionArgs = {
  country: Scalars['String']['input'];
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  minCount?: InputMaybe<Scalars['Int']['input']>;
  sex?: InputMaybe<Sex>;
};


export type QueryStrengthByTestedStatusArgs = {
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  sex?: InputMaybe<Sex>;
};


export type QueryTopLiftersArgs = {
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  scoreBy?: InputMaybe<ScoreMetric>;
  sex?: InputMaybe<Sex>;
  weightClassKg?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTotalByBodyweightArgs = {
  bodyweightMax?: InputMaybe<Scalars['Float']['input']>;
  bodyweightMin?: InputMaybe<Scalars['Float']['input']>;
  bucketSize?: InputMaybe<Scalars['Float']['input']>;
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  sex?: InputMaybe<Sex>;
};


export type QueryTotalProgressionByYearArgs = {
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  federation?: InputMaybe<Scalars['String']['input']>;
  sex?: InputMaybe<Sex>;
};

/** Average strength metrics aggregated by lifter's home state/province within a country */
export type RegionStrength = {
  __typename?: 'RegionStrength';
  avgDots?: Maybe<Scalars['Float']['output']>;
  avgTotal?: Maybe<Scalars['Float']['output']>;
  count: Scalars['Int']['output'];
  medianDots?: Maybe<Scalars['Float']['output']>;
  region: Scalars['String']['output'];
};

/** Simplified lift data for SBD */
export type SbdDataPoint = {
  __typename?: 'SbdDataPoint';
  best3BenchKg?: Maybe<Scalars['Float']['output']>;
  best3DeadliftKg?: Maybe<Scalars['Float']['output']>;
  best3SquatKg?: Maybe<Scalars['Float']['output']>;
  bodyweightKg: Scalars['Float']['output'];
  equipment?: Maybe<Equipment>;
  event?: Maybe<Event>;
  name?: Maybe<Scalars['String']['output']>;
  sex?: Maybe<Sex>;
  totalKg?: Maybe<Scalars['Float']['output']>;
};

/** The metric used to rank lifters on the leaderboard */
export type ScoreMetric =
  | 'DOTS'
  | 'TOTAL'
  | 'WILKS';

/** The sex category in which the lifter competed */
export type Sex =
  | 'F'
  | 'M'
  | 'Mx';

/** Average dots score aggregated by tested status and year */
export type TestedStrength = {
  __typename?: 'TestedStrength';
  avgDots?: Maybe<Scalars['Float']['output']>;
  count: Scalars['Int']['output'];
  tested: Scalars['Boolean']['output'];
  year: Scalars['Int']['output'];
};

/** Yearly aggregate for progression line charts */
export type YearlyAggregate = {
  __typename?: 'YearlyAggregate';
  avgTotal?: Maybe<Scalars['Float']['output']>;
  count: Scalars['Int']['output'];
  equipment?: Maybe<Equipment>;
  federation?: Maybe<Scalars['String']['output']>;
  maxTotal?: Maybe<Scalars['Float']['output']>;
  sex?: Maybe<Sex>;
  year: Scalars['Int']['output'];
};

export type LiftsQueryVariables = Exact<{
  bodyweightMin?: InputMaybe<Scalars['Float']['input']>;
  bodyweightMax?: InputMaybe<Scalars['Float']['input']>;
  dateMin?: InputMaybe<Scalars['String']['input']>;
  dateMax?: InputMaybe<Scalars['String']['input']>;
  sex?: InputMaybe<Sex>;
  event?: InputMaybe<Event>;
  equipment?: InputMaybe<Equipment>;
  ageMin?: InputMaybe<Scalars['Float']['input']>;
  ageMax?: InputMaybe<Scalars['Float']['input']>;
  ageClass?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type LiftsQuery = { __typename?: 'Query', lifts: Array<{ __typename?: 'Lift', id: string, name: string, sex: Sex, event: Event, equipment: Equipment, bodyweightKg?: number | null, age?: number | null, ageClass?: string | null, date: string, best3SquatKg?: number | null, best3BenchKg?: number | null, best3DeadliftKg?: number | null, totalKg?: number | null }> };

export type TotalByBodyweightQueryVariables = Exact<{
  sex?: InputMaybe<Sex>;
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
}>;


export type TotalByBodyweightQuery = { __typename?: 'Query', totalByBodyweight: Array<{ __typename?: 'BodyweightAggregate', bodyweightBucket: number, avgTotal?: number | null, medianTotal?: number | null, count: number }> };

export type TotalProgressionByYearQueryVariables = Exact<{
  sex?: InputMaybe<Sex>;
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  federation?: InputMaybe<Scalars['String']['input']>;
}>;


export type TotalProgressionByYearQuery = { __typename?: 'Query', totalProgressionByYear: Array<{ __typename?: 'YearlyAggregate', year: number, avgTotal?: number | null, maxTotal?: number | null, count: number, federation?: string | null, equipment?: Equipment | null, sex?: Sex | null }> };

export type LiftCountByFederationQueryVariables = Exact<{
  sex?: InputMaybe<Sex>;
  equipment?: InputMaybe<Equipment>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type LiftCountByFederationQuery = { __typename?: 'Query', liftCountByFederation: Array<{ __typename?: 'FederationCount', federation: string, count: number }> };

export type StrengthByCountryStrongQueryVariables = Exact<{
  sex?: InputMaybe<Sex>;
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
}>;


export type StrengthByCountryStrongQuery = { __typename?: 'Query', strengthByCountry: Array<{ __typename?: 'CountryStrength', country: string, avgDots?: number | null, medianDots?: number | null, avgTotal?: number | null, count: number }> };

export type StrengthByCountryWeakQueryVariables = Exact<{
  sex?: InputMaybe<Sex>;
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
}>;


export type StrengthByCountryWeakQuery = { __typename?: 'Query', strengthByCountry: Array<{ __typename?: 'CountryStrength', country: string, avgDots?: number | null, medianDots?: number | null, avgTotal?: number | null, count: number }> };

export type StrengthByRegionQueryVariables = Exact<{
  country: Scalars['String']['input'];
  sex?: InputMaybe<Sex>;
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  minCount?: InputMaybe<Scalars['Int']['input']>;
}>;


export type StrengthByRegionQuery = { __typename?: 'Query', strengthByRegion: Array<{ __typename?: 'RegionStrength', region: string, avgDots?: number | null, medianDots?: number | null, avgTotal?: number | null, count: number }> };

export type TopLiftersQueryVariables = Exact<{
  sex?: InputMaybe<Sex>;
  equipment?: InputMaybe<Equipment>;
  event?: InputMaybe<Event>;
  weightClassKg?: InputMaybe<Scalars['String']['input']>;
  scoreBy?: InputMaybe<ScoreMetric>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type TopLiftersQuery = { __typename?: 'Query', topLifters: Array<{ __typename?: 'LeaderboardEntry', name: string, total: number, dots?: number | null, wilks?: number | null, bodyweightKg?: number | null, sex?: Sex | null, equipment?: Equipment | null, date?: string | null, meetName?: string | null }> };

export type SbdByBodyweightQueryVariables = Exact<{
  bodyweightMin?: InputMaybe<Scalars['Float']['input']>;
  bodyweightMax?: InputMaybe<Scalars['Float']['input']>;
  sex?: InputMaybe<Sex>;
  event?: InputMaybe<Event>;
  equipment?: InputMaybe<Equipment>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type SbdByBodyweightQuery = { __typename?: 'Query', sbdByBodyweight: Array<{ __typename?: 'SbdDataPoint', bodyweightKg: number, best3BenchKg?: number | null, best3SquatKg?: number | null, best3DeadliftKg?: number | null, totalKg?: number | null, sex?: Sex | null, event?: Event | null, equipment?: Equipment | null }> };


export const LiftsDocument = gql`
    query Lifts($bodyweightMin: Float, $bodyweightMax: Float, $dateMin: String, $dateMax: String, $sex: Sex, $event: Event, $equipment: Equipment, $ageMin: Float, $ageMax: Float, $ageClass: String, $limit: Int, $offset: Int) {
  lifts(
    bodyweightMin: $bodyweightMin
    bodyweightMax: $bodyweightMax
    dateMin: $dateMin
    dateMax: $dateMax
    sex: $sex
    event: $event
    equipment: $equipment
    ageMin: $ageMin
    ageMax: $ageMax
    ageClass: $ageClass
    limit: $limit
    offset: $offset
  ) {
    id
    name
    sex
    event
    equipment
    bodyweightKg
    age
    ageClass
    date
    best3SquatKg
    best3BenchKg
    best3DeadliftKg
    totalKg
  }
}
    `;

/**
 * __useLiftsQuery__
 *
 * To run a query within a React component, call `useLiftsQuery` and pass it any options that fit your needs.
 * When your component renders, `useLiftsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLiftsQuery({
 *   variables: {
 *      bodyweightMin: // value for 'bodyweightMin'
 *      bodyweightMax: // value for 'bodyweightMax'
 *      dateMin: // value for 'dateMin'
 *      dateMax: // value for 'dateMax'
 *      sex: // value for 'sex'
 *      event: // value for 'event'
 *      equipment: // value for 'equipment'
 *      ageMin: // value for 'ageMin'
 *      ageMax: // value for 'ageMax'
 *      ageClass: // value for 'ageClass'
 *      limit: // value for 'limit'
 *      offset: // value for 'offset'
 *   },
 * });
 */
export function useLiftsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<LiftsQuery, LiftsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<LiftsQuery, LiftsQueryVariables>(LiftsDocument, options);
      }
export function useLiftsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<LiftsQuery, LiftsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<LiftsQuery, LiftsQueryVariables>(LiftsDocument, options);
        }
// @ts-ignore
export function useLiftsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<LiftsQuery, LiftsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LiftsQuery, LiftsQueryVariables>;
export function useLiftsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LiftsQuery, LiftsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LiftsQuery | undefined, LiftsQueryVariables>;
export function useLiftsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LiftsQuery, LiftsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<LiftsQuery, LiftsQueryVariables>(LiftsDocument, options);
        }
export type LiftsQueryHookResult = ReturnType<typeof useLiftsQuery>;
export type LiftsLazyQueryHookResult = ReturnType<typeof useLiftsLazyQuery>;
export type LiftsSuspenseQueryHookResult = ReturnType<typeof useLiftsSuspenseQuery>;
export type LiftsQueryResult = ApolloReactCommon.QueryResult<LiftsQuery, LiftsQueryVariables>;
export const TotalByBodyweightDocument = gql`
    query TotalByBodyweight($sex: Sex, $equipment: Equipment, $event: Event) {
  totalByBodyweight(sex: $sex, equipment: $equipment, event: $event) {
    bodyweightBucket
    avgTotal
    medianTotal
    count
  }
}
    `;

/**
 * __useTotalByBodyweightQuery__
 *
 * To run a query within a React component, call `useTotalByBodyweightQuery` and pass it any options that fit your needs.
 * When your component renders, `useTotalByBodyweightQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTotalByBodyweightQuery({
 *   variables: {
 *      sex: // value for 'sex'
 *      equipment: // value for 'equipment'
 *      event: // value for 'event'
 *   },
 * });
 */
export function useTotalByBodyweightQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TotalByBodyweightQuery, TotalByBodyweightQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TotalByBodyweightQuery, TotalByBodyweightQueryVariables>(TotalByBodyweightDocument, options);
      }
export function useTotalByBodyweightLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TotalByBodyweightQuery, TotalByBodyweightQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TotalByBodyweightQuery, TotalByBodyweightQueryVariables>(TotalByBodyweightDocument, options);
        }
// @ts-ignore
export function useTotalByBodyweightSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TotalByBodyweightQuery, TotalByBodyweightQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TotalByBodyweightQuery, TotalByBodyweightQueryVariables>;
export function useTotalByBodyweightSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TotalByBodyweightQuery, TotalByBodyweightQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TotalByBodyweightQuery | undefined, TotalByBodyweightQueryVariables>;
export function useTotalByBodyweightSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TotalByBodyweightQuery, TotalByBodyweightQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TotalByBodyweightQuery, TotalByBodyweightQueryVariables>(TotalByBodyweightDocument, options);
        }
export type TotalByBodyweightQueryHookResult = ReturnType<typeof useTotalByBodyweightQuery>;
export type TotalByBodyweightLazyQueryHookResult = ReturnType<typeof useTotalByBodyweightLazyQuery>;
export type TotalByBodyweightSuspenseQueryHookResult = ReturnType<typeof useTotalByBodyweightSuspenseQuery>;
export type TotalByBodyweightQueryResult = ApolloReactCommon.QueryResult<TotalByBodyweightQuery, TotalByBodyweightQueryVariables>;
export const TotalProgressionByYearDocument = gql`
    query TotalProgressionByYear($sex: Sex, $equipment: Equipment, $event: Event, $federation: String) {
  totalProgressionByYear(
    sex: $sex
    equipment: $equipment
    event: $event
    federation: $federation
  ) {
    year
    avgTotal
    maxTotal
    count
    federation
    equipment
    sex
  }
}
    `;

/**
 * __useTotalProgressionByYearQuery__
 *
 * To run a query within a React component, call `useTotalProgressionByYearQuery` and pass it any options that fit your needs.
 * When your component renders, `useTotalProgressionByYearQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTotalProgressionByYearQuery({
 *   variables: {
 *      sex: // value for 'sex'
 *      equipment: // value for 'equipment'
 *      event: // value for 'event'
 *      federation: // value for 'federation'
 *   },
 * });
 */
export function useTotalProgressionByYearQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TotalProgressionByYearQuery, TotalProgressionByYearQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TotalProgressionByYearQuery, TotalProgressionByYearQueryVariables>(TotalProgressionByYearDocument, options);
      }
export function useTotalProgressionByYearLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TotalProgressionByYearQuery, TotalProgressionByYearQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TotalProgressionByYearQuery, TotalProgressionByYearQueryVariables>(TotalProgressionByYearDocument, options);
        }
// @ts-ignore
export function useTotalProgressionByYearSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TotalProgressionByYearQuery, TotalProgressionByYearQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TotalProgressionByYearQuery, TotalProgressionByYearQueryVariables>;
export function useTotalProgressionByYearSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TotalProgressionByYearQuery, TotalProgressionByYearQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TotalProgressionByYearQuery | undefined, TotalProgressionByYearQueryVariables>;
export function useTotalProgressionByYearSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TotalProgressionByYearQuery, TotalProgressionByYearQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TotalProgressionByYearQuery, TotalProgressionByYearQueryVariables>(TotalProgressionByYearDocument, options);
        }
export type TotalProgressionByYearQueryHookResult = ReturnType<typeof useTotalProgressionByYearQuery>;
export type TotalProgressionByYearLazyQueryHookResult = ReturnType<typeof useTotalProgressionByYearLazyQuery>;
export type TotalProgressionByYearSuspenseQueryHookResult = ReturnType<typeof useTotalProgressionByYearSuspenseQuery>;
export type TotalProgressionByYearQueryResult = ApolloReactCommon.QueryResult<TotalProgressionByYearQuery, TotalProgressionByYearQueryVariables>;
export const LiftCountByFederationDocument = gql`
    query LiftCountByFederation($sex: Sex, $equipment: Equipment, $limit: Int) {
  liftCountByFederation(sex: $sex, equipment: $equipment, limit: $limit) {
    federation
    count
  }
}
    `;

/**
 * __useLiftCountByFederationQuery__
 *
 * To run a query within a React component, call `useLiftCountByFederationQuery` and pass it any options that fit your needs.
 * When your component renders, `useLiftCountByFederationQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLiftCountByFederationQuery({
 *   variables: {
 *      sex: // value for 'sex'
 *      equipment: // value for 'equipment'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useLiftCountByFederationQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<LiftCountByFederationQuery, LiftCountByFederationQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<LiftCountByFederationQuery, LiftCountByFederationQueryVariables>(LiftCountByFederationDocument, options);
      }
export function useLiftCountByFederationLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<LiftCountByFederationQuery, LiftCountByFederationQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<LiftCountByFederationQuery, LiftCountByFederationQueryVariables>(LiftCountByFederationDocument, options);
        }
// @ts-ignore
export function useLiftCountByFederationSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<LiftCountByFederationQuery, LiftCountByFederationQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LiftCountByFederationQuery, LiftCountByFederationQueryVariables>;
export function useLiftCountByFederationSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LiftCountByFederationQuery, LiftCountByFederationQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LiftCountByFederationQuery | undefined, LiftCountByFederationQueryVariables>;
export function useLiftCountByFederationSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LiftCountByFederationQuery, LiftCountByFederationQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<LiftCountByFederationQuery, LiftCountByFederationQueryVariables>(LiftCountByFederationDocument, options);
        }
export type LiftCountByFederationQueryHookResult = ReturnType<typeof useLiftCountByFederationQuery>;
export type LiftCountByFederationLazyQueryHookResult = ReturnType<typeof useLiftCountByFederationLazyQuery>;
export type LiftCountByFederationSuspenseQueryHookResult = ReturnType<typeof useLiftCountByFederationSuspenseQuery>;
export type LiftCountByFederationQueryResult = ApolloReactCommon.QueryResult<LiftCountByFederationQuery, LiftCountByFederationQueryVariables>;
export const StrengthByCountryStrongDocument = gql`
    query StrengthByCountryStrong($sex: Sex, $equipment: Equipment, $event: Event) {
  strengthByCountry(
    sex: $sex
    equipment: $equipment
    event: $event
    minCount: 20
    limit: 15
    order: DESC
  ) {
    country
    avgDots
    medianDots
    avgTotal
    count
  }
}
    `;

/**
 * __useStrengthByCountryStrongQuery__
 *
 * To run a query within a React component, call `useStrengthByCountryStrongQuery` and pass it any options that fit your needs.
 * When your component renders, `useStrengthByCountryStrongQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStrengthByCountryStrongQuery({
 *   variables: {
 *      sex: // value for 'sex'
 *      equipment: // value for 'equipment'
 *      event: // value for 'event'
 *   },
 * });
 */
export function useStrengthByCountryStrongQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<StrengthByCountryStrongQuery, StrengthByCountryStrongQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<StrengthByCountryStrongQuery, StrengthByCountryStrongQueryVariables>(StrengthByCountryStrongDocument, options);
      }
export function useStrengthByCountryStrongLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<StrengthByCountryStrongQuery, StrengthByCountryStrongQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<StrengthByCountryStrongQuery, StrengthByCountryStrongQueryVariables>(StrengthByCountryStrongDocument, options);
        }
// @ts-ignore
export function useStrengthByCountryStrongSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<StrengthByCountryStrongQuery, StrengthByCountryStrongQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StrengthByCountryStrongQuery, StrengthByCountryStrongQueryVariables>;
export function useStrengthByCountryStrongSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StrengthByCountryStrongQuery, StrengthByCountryStrongQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StrengthByCountryStrongQuery | undefined, StrengthByCountryStrongQueryVariables>;
export function useStrengthByCountryStrongSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StrengthByCountryStrongQuery, StrengthByCountryStrongQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<StrengthByCountryStrongQuery, StrengthByCountryStrongQueryVariables>(StrengthByCountryStrongDocument, options);
        }
export type StrengthByCountryStrongQueryHookResult = ReturnType<typeof useStrengthByCountryStrongQuery>;
export type StrengthByCountryStrongLazyQueryHookResult = ReturnType<typeof useStrengthByCountryStrongLazyQuery>;
export type StrengthByCountryStrongSuspenseQueryHookResult = ReturnType<typeof useStrengthByCountryStrongSuspenseQuery>;
export type StrengthByCountryStrongQueryResult = ApolloReactCommon.QueryResult<StrengthByCountryStrongQuery, StrengthByCountryStrongQueryVariables>;
export const StrengthByCountryWeakDocument = gql`
    query StrengthByCountryWeak($sex: Sex, $equipment: Equipment, $event: Event) {
  strengthByCountry(
    sex: $sex
    equipment: $equipment
    event: $event
    minCount: 20
    limit: 15
    order: ASC
  ) {
    country
    avgDots
    medianDots
    avgTotal
    count
  }
}
    `;

/**
 * __useStrengthByCountryWeakQuery__
 *
 * To run a query within a React component, call `useStrengthByCountryWeakQuery` and pass it any options that fit your needs.
 * When your component renders, `useStrengthByCountryWeakQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStrengthByCountryWeakQuery({
 *   variables: {
 *      sex: // value for 'sex'
 *      equipment: // value for 'equipment'
 *      event: // value for 'event'
 *   },
 * });
 */
export function useStrengthByCountryWeakQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<StrengthByCountryWeakQuery, StrengthByCountryWeakQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<StrengthByCountryWeakQuery, StrengthByCountryWeakQueryVariables>(StrengthByCountryWeakDocument, options);
      }
export function useStrengthByCountryWeakLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<StrengthByCountryWeakQuery, StrengthByCountryWeakQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<StrengthByCountryWeakQuery, StrengthByCountryWeakQueryVariables>(StrengthByCountryWeakDocument, options);
        }
// @ts-ignore
export function useStrengthByCountryWeakSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<StrengthByCountryWeakQuery, StrengthByCountryWeakQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StrengthByCountryWeakQuery, StrengthByCountryWeakQueryVariables>;
export function useStrengthByCountryWeakSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StrengthByCountryWeakQuery, StrengthByCountryWeakQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StrengthByCountryWeakQuery | undefined, StrengthByCountryWeakQueryVariables>;
export function useStrengthByCountryWeakSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StrengthByCountryWeakQuery, StrengthByCountryWeakQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<StrengthByCountryWeakQuery, StrengthByCountryWeakQueryVariables>(StrengthByCountryWeakDocument, options);
        }
export type StrengthByCountryWeakQueryHookResult = ReturnType<typeof useStrengthByCountryWeakQuery>;
export type StrengthByCountryWeakLazyQueryHookResult = ReturnType<typeof useStrengthByCountryWeakLazyQuery>;
export type StrengthByCountryWeakSuspenseQueryHookResult = ReturnType<typeof useStrengthByCountryWeakSuspenseQuery>;
export type StrengthByCountryWeakQueryResult = ApolloReactCommon.QueryResult<StrengthByCountryWeakQuery, StrengthByCountryWeakQueryVariables>;
export const StrengthByRegionDocument = gql`
    query StrengthByRegion($country: String!, $sex: Sex, $equipment: Equipment, $event: Event, $minCount: Int) {
  strengthByRegion(
    country: $country
    sex: $sex
    equipment: $equipment
    event: $event
    minCount: $minCount
  ) {
    region
    avgDots
    medianDots
    avgTotal
    count
  }
}
    `;

/**
 * __useStrengthByRegionQuery__
 *
 * To run a query within a React component, call `useStrengthByRegionQuery` and pass it any options that fit your needs.
 * When your component renders, `useStrengthByRegionQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStrengthByRegionQuery({
 *   variables: {
 *      country: // value for 'country'
 *      sex: // value for 'sex'
 *      equipment: // value for 'equipment'
 *      event: // value for 'event'
 *      minCount: // value for 'minCount'
 *   },
 * });
 */
export function useStrengthByRegionQuery(baseOptions: ApolloReactHooks.QueryHookOptions<StrengthByRegionQuery, StrengthByRegionQueryVariables> & ({ variables: StrengthByRegionQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<StrengthByRegionQuery, StrengthByRegionQueryVariables>(StrengthByRegionDocument, options);
      }
export function useStrengthByRegionLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<StrengthByRegionQuery, StrengthByRegionQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<StrengthByRegionQuery, StrengthByRegionQueryVariables>(StrengthByRegionDocument, options);
        }
// @ts-ignore
export function useStrengthByRegionSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<StrengthByRegionQuery, StrengthByRegionQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StrengthByRegionQuery, StrengthByRegionQueryVariables>;
export function useStrengthByRegionSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StrengthByRegionQuery, StrengthByRegionQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StrengthByRegionQuery | undefined, StrengthByRegionQueryVariables>;
export function useStrengthByRegionSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StrengthByRegionQuery, StrengthByRegionQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<StrengthByRegionQuery, StrengthByRegionQueryVariables>(StrengthByRegionDocument, options);
        }
export type StrengthByRegionQueryHookResult = ReturnType<typeof useStrengthByRegionQuery>;
export type StrengthByRegionLazyQueryHookResult = ReturnType<typeof useStrengthByRegionLazyQuery>;
export type StrengthByRegionSuspenseQueryHookResult = ReturnType<typeof useStrengthByRegionSuspenseQuery>;
export type StrengthByRegionQueryResult = ApolloReactCommon.QueryResult<StrengthByRegionQuery, StrengthByRegionQueryVariables>;
export const TopLiftersDocument = gql`
    query TopLifters($sex: Sex, $equipment: Equipment, $event: Event, $weightClassKg: String, $scoreBy: ScoreMetric, $limit: Int) {
  topLifters(
    sex: $sex
    equipment: $equipment
    event: $event
    weightClassKg: $weightClassKg
    scoreBy: $scoreBy
    limit: $limit
  ) {
    name
    total
    dots
    wilks
    bodyweightKg
    sex
    equipment
    date
    meetName
  }
}
    `;

/**
 * __useTopLiftersQuery__
 *
 * To run a query within a React component, call `useTopLiftersQuery` and pass it any options that fit your needs.
 * When your component renders, `useTopLiftersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTopLiftersQuery({
 *   variables: {
 *      sex: // value for 'sex'
 *      equipment: // value for 'equipment'
 *      event: // value for 'event'
 *      weightClassKg: // value for 'weightClassKg'
 *      scoreBy: // value for 'scoreBy'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useTopLiftersQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TopLiftersQuery, TopLiftersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TopLiftersQuery, TopLiftersQueryVariables>(TopLiftersDocument, options);
      }
export function useTopLiftersLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TopLiftersQuery, TopLiftersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TopLiftersQuery, TopLiftersQueryVariables>(TopLiftersDocument, options);
        }
// @ts-ignore
export function useTopLiftersSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TopLiftersQuery, TopLiftersQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TopLiftersQuery, TopLiftersQueryVariables>;
export function useTopLiftersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TopLiftersQuery, TopLiftersQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TopLiftersQuery | undefined, TopLiftersQueryVariables>;
export function useTopLiftersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TopLiftersQuery, TopLiftersQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TopLiftersQuery, TopLiftersQueryVariables>(TopLiftersDocument, options);
        }
export type TopLiftersQueryHookResult = ReturnType<typeof useTopLiftersQuery>;
export type TopLiftersLazyQueryHookResult = ReturnType<typeof useTopLiftersLazyQuery>;
export type TopLiftersSuspenseQueryHookResult = ReturnType<typeof useTopLiftersSuspenseQuery>;
export type TopLiftersQueryResult = ApolloReactCommon.QueryResult<TopLiftersQuery, TopLiftersQueryVariables>;
export const SbdByBodyweightDocument = gql`
    query SbdByBodyweight($bodyweightMin: Float, $bodyweightMax: Float, $sex: Sex, $event: Event, $equipment: Equipment, $limit: Int, $offset: Int) {
  sbdByBodyweight(
    bodyweightMin: $bodyweightMin
    bodyweightMax: $bodyweightMax
    sex: $sex
    event: $event
    equipment: $equipment
    limit: $limit
    offset: $offset
  ) {
    bodyweightKg
    best3BenchKg
    best3SquatKg
    best3DeadliftKg
    totalKg
    sex
    event
    equipment
  }
}
    `;

/**
 * __useSbdByBodyweightQuery__
 *
 * To run a query within a React component, call `useSbdByBodyweightQuery` and pass it any options that fit your needs.
 * When your component renders, `useSbdByBodyweightQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSbdByBodyweightQuery({
 *   variables: {
 *      bodyweightMin: // value for 'bodyweightMin'
 *      bodyweightMax: // value for 'bodyweightMax'
 *      sex: // value for 'sex'
 *      event: // value for 'event'
 *      equipment: // value for 'equipment'
 *      limit: // value for 'limit'
 *      offset: // value for 'offset'
 *   },
 * });
 */
export function useSbdByBodyweightQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<SbdByBodyweightQuery, SbdByBodyweightQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SbdByBodyweightQuery, SbdByBodyweightQueryVariables>(SbdByBodyweightDocument, options);
      }
export function useSbdByBodyweightLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SbdByBodyweightQuery, SbdByBodyweightQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SbdByBodyweightQuery, SbdByBodyweightQueryVariables>(SbdByBodyweightDocument, options);
        }
// @ts-ignore
export function useSbdByBodyweightSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<SbdByBodyweightQuery, SbdByBodyweightQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SbdByBodyweightQuery, SbdByBodyweightQueryVariables>;
export function useSbdByBodyweightSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SbdByBodyweightQuery, SbdByBodyweightQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SbdByBodyweightQuery | undefined, SbdByBodyweightQueryVariables>;
export function useSbdByBodyweightSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SbdByBodyweightQuery, SbdByBodyweightQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<SbdByBodyweightQuery, SbdByBodyweightQueryVariables>(SbdByBodyweightDocument, options);
        }
export type SbdByBodyweightQueryHookResult = ReturnType<typeof useSbdByBodyweightQuery>;
export type SbdByBodyweightLazyQueryHookResult = ReturnType<typeof useSbdByBodyweightLazyQuery>;
export type SbdByBodyweightSuspenseQueryHookResult = ReturnType<typeof useSbdByBodyweightSuspenseQuery>;
export type SbdByBodyweightQueryResult = ApolloReactCommon.QueryResult<SbdByBodyweightQuery, SbdByBodyweightQueryVariables>;