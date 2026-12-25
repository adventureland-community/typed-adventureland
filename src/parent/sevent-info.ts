import { MapKey } from "../G";
import type { CharacterEntityCXInfos } from "../entities/character-entity";
import { BetterUXWrapper } from "../types/GTypes/utils";

/** NOTE: Some event monsters don't have x and y (e.g.: Slenderman) */

/**
 * Live `parent.S.anniversary` while the season is on (`E.anniversary` from server).
 * Deleted from `S` when the season is inactive. Not joinable via `join()`.
 * @see node/logic/anniversary_event.js `tick()`
 */
export type AnniversarySEvent = {
  active: true;
  /** True when a featured host is currently selected for the round. */
  live: boolean;
  /** Epoch ms of the next selection slot. */
  next: number;
  /** Slot / round id while a host is live. */
  round?: number;
  /** Epoch ms when this host window ends. */
  expires?: number;
  /** Host character name. */
  target?: string;
  /** Host character id. */
  id?: string;
  /** Whether the featured host is still eligible / online. */
  available?: boolean;
  skin?: string;
  cx?: CharacterEntityCXInfos;
  map?: MapKey;
  x?: number;
  y?: number;
};

/**
 * Per-character eligibility snapshot (`character.anniversary`), not broadcast to strangers.
 * `null` when the season is off.
 */
export type CharacterAnniversaryStatus = {
  realm: string;
  round: number | null;
  target: string | null;
  reason:
    | "no_round"
    | "claimed"
    | "realmfatigue"
    | "hopsickness"
    | "merchant_home"
    | "host"
    | "ready"
    | "no_visit"
    | string;
};

/**
 * Account-day Witch's Cipher status on `character.witchcipher` while a round is live.
 * @see node/logic/witch_cipher.js `witch_cipher_status`
 */
export type CharacterWitchCipherStatus = {
  day?: string;
  mixes: number;
  mixes_left: number;
  parcels: number;
  /** Present when today's mixes belong to another realm (this realm has `mixes_left: 0`). */
  server?: string;
};

/**
 * Result of CODE `witch_cipher_info()` / interaction `action: "info"`.
 * @see node/logic/witch_cipher.js `witch_cipher_info`
 */
export type WitchCipherInfo = {
  mixes: number;
  mixes_left: number;
  parcels: number;
  live: boolean;
  server?: string;
};

/**
 * Live `parent.S.witchcipher` while the cauldron round runs.
 * @see node/logic/witch_cipher.js `witch_cipher_public`
 */
export type WitchCipherSEvent = {
  live: boolean;
  phase?: "gathering" | "brewing" | string;
  id?: string;
  start?: number;
  gather_end?: number;
  end?: number;
  board?: Array<{ mix: string[]; right: number }>;
  possible?: number;
  mixes?: number;
  cracks?: number;
};

/**
 * Halloween Trick or Treat progress on `character.trickortreat`.
 * @see node/logic/halloween_events.js `trick_or_treat_status`
 */
export type CharacterTrickOrTreatStatus = {
  doors: number[];
  doors_left: number;
  stamps: number;
};

/** Graveyard Rising broadcast on `parent.S` / `E.graveyard`. */
export type GraveyardSEvent = {
  live: true;
  map: MapKey;
  x: number;
  y: number;
  start?: number;
  wave?: number;
  waves?: number;
  left?: number;
  /** Gargoyle fight stats when the boss is up. */
  hp?: number;
  max_hp?: number;
  target?: string | null;
};

export type SMonsterEventLive = {
  /** Is the monster currently available? */
  live: true;
  map: MapKey;

  hp: number;
  max_hp: number;

  /** The character name that the monster is currently attacking */
  target?: string | null;

  /** A date string of when the event will end */
  end?: Date;
};

export type SMonsterEventLiveWithCoordinates = SMonsterEventLive & {
  x: number;
  y: number;
};

// TODO: don't think all events has live / spawn when not live
export type SMonsterEventNotLive = {
  /** Is the monster currently available? */
  live: false;

  /** At what date will the monster spawn? */
  spawn: string;
};

export type SMonsterEvent = BetterUXWrapper<SMonsterEventNotLive | SMonsterEventLive>;
export type SMonsterEventWithCoordinates = BetterUXWrapper<
  SMonsterEventNotLive | SMonsterEventLiveWithCoordinates
>;

export type SEventsInfos = {
  schedule: {
    time_offset: number;
    dailies: Array<number>;
    nightlies: Array<number>;
    night: boolean;
  };
} & {
  /** `wabbit` spawns hourly on a random map and inside a random monster pack.
   * It's super hard to kill for 5 minutes, which should give you enough time to join the fight!
   * read more: https://adventure.land/docs/ref/event-egghunt */
  egghunt: boolean;
  wabbit: SMonsterEventWithCoordinates;

  /** `pinkgoo` spawns every hour in a random map and inside a random monster pack.
   * Love Goo is co-op but has 98% avoidance, so it's a bit tricky to land a hit!
   * read more: https://adventure.land/docs/ref/event-valentines */
  valentines: boolean;
  pinkgoo: SMonsterEvent;

  /** read more: https://adventure.land/docs/ref/event-lunarnewyear */
  lunarnewyear: boolean;
  /** lunarnewyear: Dragold spanws every 3 hours. Take a chance to capture one of the very rare drops. A unique crown as a cosmetics item and Dragold's chrysalis! (to have a Dragold as a pet!) */
  dragold: SMonsterEventWithCoordinates;
  /** lunarnewyear: The Legendary Tiger appears to players and drops Tiger set items each time you manage to land a hit! Make sure to not hurt this peaceful and giving animal! */
  tiger: SMonsterEvent;

  /** read more https://adventure.land/docs/ref/event-holidayseason */
  holidayseason: boolean;
  grinch: SMonsterEventWithCoordinates;
  /** Frozen Reindeer Rescue at Santa's camp during Holiday Season. */
  rudolph?: SMonsterEventWithCoordinates;
  /** snowman spawns more often during holiday season */
  snowman: SMonsterEventWithCoordinates;

  /** read more: https://adventure.land/docs/ref/event-halloween */
  halloween: boolean;
  mrpumpkin: SMonsterEventWithCoordinates;
  mrgreen: SMonsterEventWithCoordinates;
  slenderman: SMonsterEvent;
  /** Headless Horseman (Halloween nightly). */
  horseman?: SMonsterEventWithCoordinates;
  /** Graveyard Rising waves + Gargoyle (Halloween). */
  graveyard?: GraveyardSEvent;
  /**
   * Witch's Cipher cauldron round. Deleted when the round ends.
   * Use `brew` / `witch_cipher_info`, not `join("witchcipher")`.
   */
  witchcipher?: WitchCipherSEvent | null;

  /** read more: https://adventure.land/docs/ref/event-goobrawl */
  goobrawl: {
    /** A date string of when the event will end */
    end?: string;
    join?: boolean;
  };

  /** read more: https://adventure.land/docs/ref/event-abtesting */
  abtesting: {
    /** A date string of when the event will end */
    end?: string;

    /** A date string of when sign-ups will stop for the event */
    signup_end: string;

    /** How many characters are on team A. TODO: Check that this is actually what it means */
    A: number;
    /** How many characters are on team B. TODO: Check that this is actually what it means */
    B: number;
    /** The event ID. TODO: Do we need this? */
    id: string;

    join?: boolean;
  };

  /**
   * Giga Crab is a challenging server event boss.
   * As long as there are Huge Crabs around, Giga Crab only receives one damage!
   * The entire server needs to get together to continually clear all the Huge Crabs that spawn.
   * The event lasts 40 minutes but as long as Giga Crab is being engaged, the event goes on!
   * read more: https://adventure.land/docs/ref/event-crabxx */
  crabxx: SMonsterEventWithCoordinates;

  /** read more: https://adventure.land/docs/ref/event-franky */
  franky: SMonsterEventWithCoordinates;
  /**
   * icegolem is located on a closed island, make sure to not get stuck when the event is over.
   * read more: https://adventure.land/docs/ref/event-icegolem */
  icegolem: SMonsterEventWithCoordinates;

  /**
   * Ten Years of Adventure Land — present only while the season is active.
   * Use for kiss targets / Mira; do not call `join("anniversary")`.
   */
  anniversary?: AnniversarySEvent;
};
