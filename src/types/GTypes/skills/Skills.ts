import type { ClassKey } from "../classes/Classes";
import type { ConditionKey } from "../conditions/Conditions";
import type { DismantleKey } from "../dismantle/Dismantle";
import type { ItemKey } from "../items/index";
import type { ProjectileKey } from "../projectiles/Projectiles";
import type { ThrowKey } from "../items/Throw";
import type { WeaponType, OffhandType } from "../items/index";
import type { StatType } from "../../../items";
import type { Attribute } from "../../../entities/attributes";
import type { DamageType, SlotType } from "../../../entity";

export type SkillKey =
  | "3shot" // 3-Shot
  | "4fingers" // 4 Finger Technique
  | "5shot" // 5-Shot
  | "absorb" // Absorb Sins
  | "agitate" // Agitate
  | "alchemy" // Alchemy
  | "anger" // Anger
  | "attack" // Attack
  | "blink" // Blink
  | "burst" // Mana Burst
  | "cburst" // Controlled Mana Burst
  | "charge" // Charge
  | "charm" // Charm
  | "cleave" // Cleave
  | "curse" // Curse
  | "curse_aura" // Curse
  | "dampening_aura" // Dampening
  | "darkblessing" // Dark Blessing
  | "dash" // Dash
  | "deepfreeze" // Deepfreeze
  | "emotion" // Random Emote
  | "energize" // Energize
  | "entangle" // Entangle
  | "esc" // ESC
  | "fireball" // Fireball
  | "fishing" // Fishing
  | "frostball" // Frostball
  | "gm" // GM Abilities
  | "hardshell" // Hard Shell
  | "heal" // Heal
  | "healing" // Healing
  | "huntersmark" // Hunter's Mark
  | "interact" // Interact
  | "invis" // Assassin's Smoke
  | "light" // Light
  | "magiport" // Magiport
  | "massproduction" // Mass Production
  | "massproductionpp" // Mass Production++
  | "mcourage" // Merchant's Courage
  | "mentalburst" // Mental Burst
  | "mfrenzy" // Merchant's Frenzy
  | "mining" // Mining
  | "mlight" // Light
  | "mluck" // Merchant's Luck
  | "move_down" // Move Down
  | "move_left" // Move Left
  | "move_right" // Move Right
  | "move_up" // Move Up
  | "mshield" // Mana Shield
  | "mtangle" // Tangle
  | "multi_burn" // Multi Burn
  | "multi_freeze" // Multi Freeze
  | "open_snippet" // Open Snippet
  | "partyheal" // Party Heal
  | "pcoat" // A Poisonous Touch
  | "phaseout" // Phase Out
  | "pickpocket" // Pickpocket
  | "piercingshot" // Piercing Shot
  | "poisonarrow" // Poison Arrow
  | "portal" // Portal
  | "power" // Power
  | "pure_eval" // Pure Eval
  | "purify" // Purify
  | "quickpunch" // Quick Punch
  | "quickstab" // Quick Stab
  | "reflection" // Reflective Shield
  | "regen_hp" // Regenerate HP
  | "regen_mp" // Regenerate MP
  | "revive" // Revive!
  | "rspeed" // Rogue Swiftness
  | "scare" // Scare
  | "self_healing" // Healing
  | "selfheal" // Heal
  | "shadowstrike" // Shadow Strike
  | "smash" // Smash
  | "snippet" // Snippet
  | "snowball" // Snowball
  | "stack" // Stacked Damage
  | "stomp" // Stomp
  | "stone" // Stone
  | "stop" // Stop
  | "supershot" // Supershot
  | "tangle" // Tangle
  | "taunt" // Taunt
  | "temporalsurge" // Temporal Surge
  | "throw" // Throw Stuff
  | "toggle_character" // Toggle Character
  | "toggle_code" // Toggle Code
  | "toggle_inventory" // Toggle Inventory
  | "toggle_run_code" // Engage/Disengage Code
  | "toggle_stats" // Toggle Stats
  | "track" // Track
  | "travel" // Travel!
  | "use_hp" // Use HP Potion
  | "use_mp" // Use MP Potion
  | "use_town" // Town
  | "warcry" // War Cry
  | "warp" // Warp
  | "warpstomp" // Warpstomp
  | "weakness_aura" // Weakness
  | "xpower" // Power
  | "zap" // Zap
  | "zapperzap" // Zap
  | "aether_shield" // Aether Shield
  | "arcane_needle" // Arcane Needle
  | "beacon_of_resolve" // Beacon of Resolve
  | "boop" // Boop
  | "cleansing_light" // Cleansing Light
  | "drop_egg" // Drop Egg
  | "fanofknives" // Fan of Knives
  | "fart" // Fart
  | "guardians_oath" // Guardian's Oath
  | "headwiggle" // Head Wiggle
  | "hearts_single" // Rising Hearts
  | "highfive" // High Five
  | "ikissyou" // I Kiss You
  | "joy" // Joy
  | "jump" // Jump
  | "makeawish" // Make a Wish
  | "massexchange" // Mass Exchange
  | "massexchangepp" // Mass Exchange++
  | "mirrordance" // Mirror Disco
  | "paladin_aura" // Paladin Aura
  | "pocketstorm" // Pocket Storm
  | "rimeshatter" // Rime Shatter
  | "rimeshell" // Rime Shell
  | "shelter" // Shelter
  | "shield_slam" // Shield Slam
  | "spotlight" // Spotlight
  | "superjump" // Super Jump
  | "wiggle" // Wiggle
  | "sinisterlaugh" // Sinister Laugh
  | "command" // Command
  | "intervene" // Intervene
  | "pull"; // Pull

export interface GSkill {
  action?: string;
  apiercing?: number;
  armor_cap?: number;
  armor_multiplier?: number;
  aura?: boolean;
  class?: ClassKey[];
  code?: boolean | string;
  complementary?: string;
  condition?: ConditionKey;
  /** Extra pure damage per eligible buff/debuff removed (Purify). */
  condition_damage?: number;
  consume?: ItemKey;
  cooldown?: number;
  cooldown_group?: string;
  cooldown_multiplier?: number;
  damage?: number;
  damage_multiplier?: number;
  damage_type?: DamageType;
  default_state?: string;
  duration?: number;
  duration_max?: number;
  duration_min?: number;
  /** Emotion / emote id played by this skill (e.g. Sinister Laugh). */
  emote?: string;
  explanation?: string;
  exclusive_condition?: ConditionKey;
  fixed_range?: boolean;
  global?: boolean;
  heal?: boolean;
  hostile?: boolean;
  inventory?: [ThrowKey];
  kill_buff?: ConditionKey;
  level?: number;
  levels?: Array<[number, number]>;
  link_range?: number;
  list?: boolean;
  max?: number;
  max_targets?: number;
  merchant_use?: boolean;
  monster?: boolean;
  monsters?: boolean;
  mp?: number;
  mp_return_levels?: Array<[number, number]>;
  multi?: boolean;
  name: string;
  negative?: [DismantleKey];
  no_reflection?: boolean;
  no_self?: boolean;
  nprop?: [SkillKey, string];
  offhand_type?: OffhandType;
  output?: number;
  party?: boolean;
  passive?: boolean;
  persistent?: boolean;
  pierces_immunity?: boolean;
  positive?: [DismantleKey];
  procs?: boolean;
  projectile?: ProjectileKey;
  range?: number;
  range_bonus?: number;
  range_multiplier?: number;
  rank_levels?: number[];
  ratio?: number;
  requirements?: Partial<Record<StatType, number>>;
  reuse_cooldown?: number;
  rpiercing?: number;
  set_speed?: number;
  share?: SkillKey;
  skin?: string;
  skins?: [string, string, string];
  slot?: Array<[SlotType, ItemKey]>;
  /** Cap on Rogue-stack bonus damage (Purify). */
  stack_bonus_cap?: number;
  /** Pure damage per Rogue stack on the target (Purify). */
  stack_damage?: number;
  states?: Record<
    string,
    {
      name: string;
      condition: ConditionKey;
      values: Partial<Record<StatType | Attribute, number[]>>;
    }
  >;
  target?: boolean | string;
  targets?: number;
  toggle?: boolean;
  type?: string;
  ui?: boolean;
  use_range?: boolean;
  variance?: number;
  warning?: string;
  wtype?: Array<WeaponType> | WeaponType;
}
