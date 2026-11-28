import type { DashboardLayout } from "./dashboard-layout";
import type { AppLocale } from "./locale";
import type { MemberMessagingState, MessagePermission } from "./messages";
import type { OnboardingState } from "./onboarding";
import type { PlanId } from "./billing";
import type { LengthUnit, WeekStartsOn } from "./regional";
import type {
  IsoDateString,
  Sex,
  WeightUnit,
} from './shared';
import type { PersonalRecordEntry } from './analytics';
import type {
  ComebackRecognitionSummary,
  EarnedAchievement,
  RankTitleStyle,
  RenaissanceRankDefinition,
} from './achievements';
import type { MemberModerationState } from './moderation';
import type { SharedRoutineSummary } from './routine-sharing';

// User contracts ----------------------------------------------------------

export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 30;
export const USERNAME_PATTERN_SOURCE =
  '^[a-z0-9][a-z0-9_-]{1,28}[a-z0-9]$';
export const PROFILE_BIO_MAX_LENGTH = 500;
export const PROFILE_LOCATION_MAX_LENGTH = 100;
export const PROFILE_TRAINING_GOALS_MAX = 3;
export const PROFILE_TRAINING_DISCIPLINES_MAX = 3;
export const PROFILE_FAVORITE_EXERCISES_MAX = 5;
export const RESERVED_USERNAMES = [
  'achievements',
  'admin',
  'api',
  'auth',
  'dashboard',
  'edit',
  'exercises',
  'help',
  'login',
  'logout',
  'me',
  'new',
  'notifications',
  'privacy',
  'profile',
  'profiles',
  'progress',
  'register',
  'routines',
  'schedule',
  'search',
  'settings',
  'signup',
  'sunnsteel',
  'sunsteel',
  'support',
  'system',
  'terms',
  'users',
  'workouts',
] as const;

export const PROFILE_VISIBILITY_VALUES = [
  'PUBLIC',
  'FOLLOWERS',
  'PRIVATE',
] as const;
export type ProfileVisibility = (typeof PROFILE_VISIBILITY_VALUES)[number];

export const TRAINING_GOAL_VALUES = [
  'STRENGTH',
  'MUSCLE_GROWTH',
  'FAT_LOSS',
  'ENDURANCE',
  'GENERAL_FITNESS',
  'ATHLETIC_PERFORMANCE',
  'MOBILITY',
] as const;
export type TrainingGoal = (typeof TRAINING_GOAL_VALUES)[number];

export const TRAINING_EXPERIENCE_LEVEL_VALUES = [
  'BEGINNER',
  'INTERMEDIATE',
  'ADVANCED',
] as const;
export type TrainingExperienceLevel =
  (typeof TRAINING_EXPERIENCE_LEVEL_VALUES)[number];

export const TRAINING_DISCIPLINE_VALUES = [
  'BODYBUILDING',
  'POWERLIFTING',
  'WEIGHTLIFTING',
  'CALISTHENICS',
  'STRONGMAN',
  'HYBRID_TRAINING',
  'GENERAL_STRENGTH',
] as const;
export type TrainingDiscipline = (typeof TRAINING_DISCIPLINE_VALUES)[number];

export const PREFERRED_TRAINING_STYLE_VALUES = [
  'FULL_BODY',
  'UPPER_LOWER',
  'PUSH_PULL_LEGS',
  'BODY_PART_SPLIT',
  'CIRCUIT',
] as const;
export type PreferredTrainingStyle =
  (typeof PREFERRED_TRAINING_STYLE_VALUES)[number];

export interface ProfileFavoriteExercise {
  id: string;
  name: string;
}

export interface TrainingIdentity {
  goals: TrainingGoal[];
  experienceLevel: TrainingExperienceLevel | null;
  disciplines: TrainingDiscipline[];
  preferredStyle: PreferredTrainingStyle | null;
  favoriteExercises: ProfileFavoriteExercise[];
}

export interface ProfilePrivacySettings {
  biography: ProfileVisibility;
  location: ProfileVisibility;
  trainingIdentity: ProfileVisibility;
  workoutHistory: ProfileVisibility;
  records: ProfileVisibility;
  routines: ProfileVisibility;
  achievements: ProfileVisibility;
  bodyMetrics: ProfileVisibility;
  /** PROG-12: the dated weight and measurement history, separate from bodyMetrics. */
  bodyProgress: ProfileVisibility;
  /**
   * ACH-10: the current Renaissance rank, wherever another member sees it
   * (the profile header, the Achievements section, a featured rank, the
   * profile card). The one setting that starts at `PUBLIC`.
   */
  rank: ProfileVisibility;
}

export interface ProfileDiscoverySettings {
  discoverableByName: boolean;
  discoverableByUsername: boolean;
  discoverableByContacts: boolean;
}

export interface ProfileViewerAccess {
  biography: boolean;
  location: boolean;
  trainingIdentity: boolean;
  workoutHistory: boolean;
  records: boolean;
  routines: boolean;
  achievements: boolean;
  bodyMetrics: boolean;
  bodyProgress: boolean;
  rank: boolean;
}

export interface PublicTrainingSummary {
  completedWorkouts: number;
  totalVolumeKg: number;
  currentStreakDays: number;
  bestStreakDays: number;
}

export interface PublicBodyMetrics {
  age?: number | null;
  sex?: Sex | null;
  weightKg?: number | null;
  heightCm?: number | null;
}

/**
 * `ROUTINE` is `PROF-08`: a shared routine is a fourth kind of featured item,
 * not a second showcase. It carries a `SharedRoutineSummary`, so a slot on a
 * profile still cannot express the owner's training.
 */
export const FEATURED_PROFILE_ITEM_KINDS = [
  'RECORD',
  'ACHIEVEMENT',
  'RANK',
  'ROUTINE',
] as const;
export type FeaturedProfileItemKind =
  (typeof FEATURED_PROFILE_ITEM_KINDS)[number];

export const FEATURED_PROFILE_ITEMS_MAX = 6;
export const FEATURED_PROFILE_REFERENCE_MAX_LENGTH = 100;

/** Owner-supplied selection. Array order becomes the public display order. */
export interface FeaturedProfileSelectionInput {
  kind: FeaturedProfileItemKind;
  referenceId: string;
}

/** Stored selection returned to its owner, ordered by `position`. */
export interface FeaturedProfileSelection
  extends FeaturedProfileSelectionInput {
  position: number;
}

export interface FeaturedProfileSelectionsResponse {
  items: FeaturedProfileSelection[];
}

export interface ReplaceFeaturedProfileItemsRequest {
  items: FeaturedProfileSelectionInput[];
}

type FeaturedProfileItemBase = FeaturedProfileSelection;

export interface FeaturedProfileRecordItem extends FeaturedProfileItemBase {
  kind: 'RECORD';
  record: PersonalRecordEntry;
}

export interface FeaturedProfileAchievementItem extends FeaturedProfileItemBase {
  kind: 'ACHIEVEMENT';
  achievement: EarnedAchievement;
}

export interface FeaturedProfileRankItem extends FeaturedProfileItemBase {
  kind: 'RANK';
  rank: RenaissanceRankDefinition;
}

/**
 * PROF-08. `referenceId` is the routine's id. It is resolved through the same
 * `ROUT-04` rule as every other read of somebody else's routine, so the
 * account-level `PROF-06` routines rule caps the routine's own visibility and
 * a slot the viewer may not see is omitted rather than emptied.
 */
export interface FeaturedProfileRoutineItem extends FeaturedProfileItemBase {
  kind: 'ROUTINE';
  routine: SharedRoutineSummary;
}

/** Privacy-filtered, currently valid selections in owner-defined order. */
export type FeaturedProfileItem =
  | FeaturedProfileRecordItem
  | FeaturedProfileAchievementItem
  | FeaturedProfileRankItem
  | FeaturedProfileRoutineItem;

/** Complete earned ledger allowed by the profile achievements privacy rule. */
export interface PublicProfileAchievements {
  /** Null unless the `rank` rule also allows the viewer to see it (ACH-10). */
  rank: RenaissanceRankDefinition | null;
  achievements: EarnedAchievement[];
  comeback: ComebackRecognitionSummary | null;
}

export interface UserProfile {
  timeZone?: string | null;
  id: string;
  email: string;
  username: string;
  name: string;
  lastName?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  location?: string | null;
  trainingIdentity: TrainingIdentity;
  age?: number | null;
  sex?: Sex | null;
  weight?: number | null;
  height?: number | null;
  weightUnit: WeightUnit;
  privacySettings: ProfilePrivacySettings;
  discoverySettings: ProfileDiscoverySettings;
  /**
   * TRUST-04: whether this account may open the moderation queue. It is on
   * the owner's own profile only and never on `PublicUserProfile` — who
   * moderates is not a fact other members are owed.
   */
  isModerator: boolean;
  /**
   * DASH-05 / PREF-03: the owner's dashboard order and hidden sections,
   * already normalized. The server always sends it; a client treats a
   * missing one as the default layout.
   */
  dashboardLayout?: DashboardLayout;
  /**
   * I18N-02: the language the owner chose, or null to follow each device.
   * On the owner's own profile only.
   */
  locale?: AppLocale | null;
  /**
   * PREF-04: the weekday the owner's weeks start on. The server always sends
   * it; a client treats a missing one as Monday (`DEFAULT_WEEK_STARTS_ON`).
   */
  weekStartsOn?: WeekStartsOn;
  /**
   * BILL-01: the plan the account is on now, decided by the server from its
   * grants. On the owner's own profile only; a missing one is FREE.
   */
  plan?: PlanId;
  /** ONBOARD-01: how far the account has come through onboarding. */
  onboarding?: OnboardingState;
  /** MSG-01: who may start a conversation with this member. */
  messagePermission?: MessagePermission;
  /** PREF-04: how lengths are shown; a missing one is centimetres. */
  lengthUnit?: LengthUnit;
  /**
   * ACH-13: the rank title style the owner chose, or null while they have not
   * chosen (`rankTitleStyleFor` then decides). On the owner's own profile only.
   */
  rankTitleStyle?: RankTitleStyle | null;
  followerCount: number;
  followingCount: number;
  createdAt: IsoDateString;
  updatedAt: IsoDateString;
}

export interface PublicUserProfile {
  id: string;
  username: string;
  name: string;
  lastName?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  location?: string | null;
  trainingIdentity?: TrainingIdentity;
  createdAt: IsoDateString;
  updatedAt: IsoDateString;
  followerCount: number;
  followingCount: number;
  isFollowedByMe: boolean;
  /**
   * PROF-10: only on the authenticated read, and only about the viewer's own
   * action. A profile never says it has blocked the viewer — a blocked viewer
   * gets a 404, as a denied routine does.
   */
  moderation?: MemberModerationState;
  viewerAccess: ProfileViewerAccess;
  trainingSummary?: PublicTrainingSummary;
  personalRecords?: PersonalRecordEntry[];
  featuredItems: FeaturedProfileItem[];
  achievements?: PublicProfileAchievements;
  bodyMetrics?: PublicBodyMetrics;
  /**
   * ACH-10: the member's current rank, present only when `viewerAccess.rank`
   * allows it; null while their analytics are not ready.
   */
  rank?: RenaissanceRankDefinition | null;
  /**
   * ACH-13: the style this viewer reads the member's rank titles in, wherever
   * the rank appears on this profile (the header, Achievements, a featured
   * rank). Present with `rank`, decided by `rankTitleStyleFor`.
   */
  rankTitleStyle?: RankTitleStyle;
  /**
   * MSG-01: on the authenticated read only, whether the viewer may start a
   * conversation with this member and the one they already share.
   */
  messaging?: MemberMessagingState;
}

export interface UpdateProfileRequest {
  username?: string;
  name?: string;
  lastName?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  location?: string | null;
  trainingGoals?: TrainingGoal[];
  trainingExperienceLevel?: TrainingExperienceLevel | null;
  trainingDisciplines?: TrainingDiscipline[];
  preferredTrainingStyle?: PreferredTrainingStyle | null;
  favoriteExerciseIds?: string[];
  age?: number | null;
  sex?: Sex | null;
  weight?: number | null;
  height?: number | null;
  weightUnit?: WeightUnit;
  /** PREF-04: how lengths are shown. `height` is always centimetres. */
  lengthUnit?: LengthUnit;
  /**
   * PROG-12: the member's local date (YYYY-MM-DD). A changed weight is also
   * recorded as that date's body measurement; without it the server uses UTC.
   */
  localDate?: string;
}

export type UpdateProfilePrivacyRequest = Omit<
  ProfilePrivacySettings,
  'biography' | 'location' | 'trainingIdentity' | 'bodyProgress' | 'rank'
> &
  Partial<
    Pick<
      ProfilePrivacySettings,
      'biography' | 'location' | 'trainingIdentity' | 'bodyProgress' | 'rank'
    >
  >;

export type UpdateProfileDiscoveryRequest = ProfileDiscoverySettings;

// Equipment preferences -------------------------------------------------

export interface PlatePairInventory {
  weightKg: number;
  pairCount: number;
}

export interface TrainingLocationPreference {
  id: string;
  name: string;
  isDefault: boolean;
  barWeightKg: number;
  availablePlatePairs: PlatePairInventory[];
  equipment: string[];
  createdAt: IsoDateString;
  updatedAt: IsoDateString;
}

export interface TrainingLocationPreferenceInput {
  id?: string;
  name: string;
  isDefault: boolean;
  barWeightKg: number;
  availablePlatePairs: PlatePairInventory[];
  equipment: string[];
}

export interface ReplaceTrainingLocationsRequest {
  locations: TrainingLocationPreferenceInput[];
}

export interface UserSearchResponse {
  id: string;
  username: string;
  name: string;
  lastName?: string | null;
  avatarUrl?: string | null;
}

// Relationship lists ----------------------------------------------------

/**
 * `followers` and `following` are the profile's own relations. `mutuals` is
 * relative to the viewer: accounts that follow the profile and that the viewer
 * follows. On the viewer's own profile that is the set of mutual follows.
 */
export const RELATIONSHIP_LIST_KINDS = [
  'followers',
  'following',
  'mutuals',
] as const;
export type RelationshipListKind = (typeof RELATIONSHIP_LIST_KINDS)[number];

export const RELATIONSHIP_LIST_DEFAULT_LIMIT = 20;
export const RELATIONSHIP_LIST_MAX_LIMIT = 50;
export const FOLLOW_SUGGESTIONS_DEFAULT_LIMIT = 10;
export const FOLLOW_SUGGESTIONS_MAX_LIMIT = 20;

/** A member as seen by the signed-in viewer. Never carries email. */
export interface RelationshipMember extends UserSearchResponse {
  isFollowedByMe: boolean;
  followsMe: boolean;
}

export interface RelationshipListQuery {
  /** Opaque value returned as `nextCursor` by the previous page. */
  cursor?: string;
  limit?: number;
}

/**
 * Stable successful response of GET /users/:identifier/followers, /following
 * and /mutuals. Items are ordered by the date the relation was created, newest
 * first.
 */
export interface RelationshipListResponse {
  kind: RelationshipListKind;
  items: RelationshipMember[];
  nextCursor?: string;
}

export const FOLLOW_SUGGESTION_REASONS = [
  'FOLLOWS_YOU',
  'FOLLOWED_BY_PEOPLE_YOU_FOLLOW',
] as const;
export type FollowSuggestionReason =
  (typeof FOLLOW_SUGGESTION_REASONS)[number];

export interface FollowSuggestion extends RelationshipMember {
  reason: FollowSuggestionReason;
  /** How many accounts the viewer follows also follow this member. */
  mutualCount: number;
}

/** Stable successful response of GET /users/me/suggestions. */
export interface FollowSuggestionsResponse {
  items: FollowSuggestion[];
}
