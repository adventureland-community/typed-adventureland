import type { GameKey } from "../games/Games";
import type { ImagesetKey } from "../imagesets/Imagesets";
import type { DungeonKeyKey, ItemKey } from "../items";
import type { MonsterKey } from "../monsters/Monsters";
import type { NpcKey, NpcRole } from "../npcs/Npcs";
import type { TilesetKey } from "../tilesets/Tilesets";
import type { Tuple } from "../utils";
import { EventKey } from "../events";
import { GGeometry } from "../geometry";

export type MapKey =
  | "abtesting" // A/B Testing
  | "arena" // Arena
  | "bank" // The Bank
  | "bank_b" // The Bank [Basement]
  | "bank_u" // The Bank [Underground]
  | "batcave" // Cave of Beginnings
  | "cave" // Cave of Darkness
  | "cgallery" // Cosmetics Gallery
  | "crypt" // The Crypt [Cave]
  | "cyberland" // Cyberland
  | "d_e" // Dungeon [Entrance]
  | "d2" // Dark World
  | "desertland" // Desertland
  | "duelland" // Duelland
  | "dungeon0" // Dungeon
  | "gateway" // Underground [Gateway]
  | "goobrawl" // Goo Brawl!
  | "halloween" // Spooky Forest
  | "hut" // The Hut
  | "jail" // Jail
  | "level1" // Underground [Entrance]
  | "level2" // Underground [Passing]
  | "level2e" // Underground [East]
  | "level2n" // Underground [North]
  | "level2s" // Underground [South]
  | "level2w" // Underground [West]
  | "level3" // Underground [Deeps]
  | "level4" // Underground [Abyss]
  | "main" // Mainland
  | "mansion" // The Mansion
  | "mforest" // Mystical Forest
  | "mtunnel" // Underground [Tunnel]
  | "old_bank" // The Bank
  | "old_main" // Old Town
  | "original_main" // Town
  | "resort" // Holo Resort
  | "resort_e" // Holo Resort
  | "shellsisland" // New Town!
  | "ship0" // The Pirate Ship
  | "spider_instance" // The Spider Den
  | "spookytown" // Spooky Town
  | "tavern" // The Tavern
  | "test" // Test
  | "tomb" // The Tomb
  | "tunnel" // Mining Tunnel
  | "ucliffs" // Underground [Cliffs]
  | "uhills" // Underground [Hills]
  | "winter_cave" // Frozen Cave
  | "winter_cove" // Frozen Cove
  | "winter_inn" // Wanderers' Inn
  | "winter_inn_rooms" // Rooms
  | "winter_instance" // Lair of the Dark Mage
  | "winterland" // Winterland
  | "woffice"; // Wizard's Crib

export type MapZoneKey = "fishing" | "mining";

export interface GMap {
  animatables?: {
    dreams_gate?: {
      collision?: Array<[number, number, number, number]>;
      position: string;
      role?: NpcRole;
      x: number;
      y: number;
    };
    the_door?: {
      position: string;
      x: number;
      y: number;
    };
    the_lever?: {
      position: string;
      x: number;
      y: number;
    };
  };
  burn_multiplier?: number;
  code?: string;
  day?: boolean;
  data: GGeometry;
  doors: Array<
    | [number, number, number, number, MapKey, number]
    | [number, number, number, number, MapKey, number, number]
    | [number, number, number, number, MapKey, number, number, "key", DungeonKeyKey]
    | [number, number, number, number, MapKey, number, number, "ulocked", "complicated"]
    | [number, number, number, number, MapKey, number, number, "protected" | "ulocked"]
  >;
  drop_norm?: number;
  // TODO: Should be EventKey but "pirateship" is not in there.
  event?: EventKey | "pirateship";
  freeze_multiplier?: number;
  fx?: string;
  ignore?: boolean;
  instance?: boolean;
  irregular?: boolean;
  key: string;
  loss?: boolean;
  lux?: number;
  machines?: Array<{
    set: ImagesetKey;
    y: number;
    x: number;
    frames: Array<[number, number, number, number]>;
    subframes?: Array<[number, number, number, number]>;
    type: GameKey;
  }>;
  /**
   * Merchants on the map that sell validates against
   */
  merchants?: Array<{
    /** The map the merchant currently is on */
    map: MapKey;
    /** The unique id of the instance you are in, else a `MapKey` */
    in: MapKey | string;
    x: number;
    y: number;
    id: NpcKey;
  }>;
  monsters?: Array<{
    boundaries?: Array<[MapKey, number, number, number, number]>;
    boundary?: [number, number, number, number];
    count: number;
    gatekeeper?: boolean;
    grow?: boolean;
    polygon?: Array<[number, number]>;
    position?: [number, number];
    rage?: [number, number, number, number];
    random?: boolean;
    roam?: boolean;
    radius?: number;
    season?: EventKey | string;
    stype?: string;
    special?: boolean;
    type: MonsterKey;
  }>;
  mount?: boolean;
  name: string;
  no_bounds?: boolean;
  no_town?: boolean;
  npcs: Array<{
    position?: [x: number, y: number] | [number, number, number];
    id: NpcKey;
    name?: string;
    boundary?: [number, number, number, number];
    positions?: [[number, number], [number, number, number]];
    season?: EventKey | string;
  }>;
  old_monsters?: Tuple<
    {
      count: number;
      boundary: [number, number, number, number];
      type: MonsterKey;
    },
    12
  >;
  on_death?: [MapKey, number];
  on_exit?: [MapKey, number];
  outside?: boolean;
  pvp?: boolean;
  quirks?: Array<
    [number, number, number, number, string, string] | [number, number, number, number, string]
  >;
  ref?: {
    c_mid?: [number, number];
    cx?: [number, number, number, number];
    poof?: {
      in: MapKey;
      map: MapKey;
      x: number;
      y: number;
    };
    u_mid?: [number, number];
  };
  safe?: boolean;
  safe_pvp?: boolean;
  small_steps?: boolean;
  /**
   * direction is the way the character spawns 0 down,1 right, 2 bottom ,3 left.
   * size indicates an area you could spawn in with x,y as the center.
   */
  spawns: Array<
    | [x: number, y: number]
    | [x: number, y: number, direction: number]
    | [x: number, y: number, direction: number, size: number]
  >;
  traps?: [
    {
      polygon?: Tuple<[number, number], 60>;
      position?: [number, number];
      type: string;
    }
  ];
  unlist?: boolean;
  /**
   * The position of the upgrade station where you can upgrade
   */
  upgrade?: {
    map: MapKey;
    in: MapKey | string;
    x: number;
    y: number;
    id: NpcKey;
  };
  /**
   * The position of the compound station where you can compound
   */
  compound?: {
    map: MapKey;
    in: MapKey | string;
    x: number;
    y: number;
    id: NpcKey;
  };
  /**
   * Positions where the item is sold.
   */
  items?: Partial<
    Record<
      ItemKey,
      Array<{
        map: MapKey;
        in: MapKey | string;
        x: number;
        y: number;
        id: NpcKey;
      }>
    >
  >;
  weather?: string;
  world?: TilesetKey;
  zones?: [
    {
      drop: string;
      polygon: Array<[number, number]>;
      type: MapZoneKey;
    }
  ];
}
