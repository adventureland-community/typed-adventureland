import { ItemKey, SkillKey } from "./G";
import type { ItemInfo } from "./items";
import { Tuple } from "./types/GTypes/utils";

export {}; // Augmentations for the global scope can only be directly nested in external modules or ambient module declarations.

/** Resolved `use_skill("fishing"|"mining")` when the cast completes without failure. */
export type GatherSkillResult = {
  success: true;
  /** `"fishing_success"` / `"mining_success"` on a bite/hit; `"*_none"` on a miss. */
  response: "fishing_success" | "fishing_none" | "mining_success" | "mining_none";
  place: "fishing" | "mining";
  request_id: string;
  /** True on a bite/hit; false when the cast completed with no catch (`*_none`). */
  found: boolean;
  /**
   * Item key awarded on a successful gather. Omitted when the bag is full or the
   * drop table rolled empty (even if `found` is true).
   */
  reward?: ItemKey;
  /** Inventory slot of the awarded item when `reward` is present. */
  num?: number;
  /** Cached item snapshot when `reward` is present. */
  item?: ItemInfo;
  slot?: "mainhand";
};

/** Resolved `use_skill("intervene", target)` result. */
export type InterveneSkillResult = {
  response: "data";
  place: "intervene";
  success: true;
  /** Friendly player name who is now Warded. */
  target: string;
  /** Monster IDs that turned on you (up to 3, highest Attack first); may be empty. */
  ids: string[];
};

/** Resolved `use_skill("command", target)` result. */
export type CommandSkillResult = {
  response: "data";
  place: "command";
  success: true;
  /** Monster IDs that turned on you and became Compelled. */
  ids: string[];
};

/** Resolved `use_skill("pull")` result. */
export type PullSkillResult = {
  response: "data";
  place: "pull";
  success: true;
  /** Nearby monster IDs that turned on you and became Compelled; may be empty. */
  ids: string[];
};

export type GatherSkillFailure = {
  failed: true;
  success?: false;
  response: "fishing_fail" | "mining_fail" | string;
  place: "fishing" | "mining";
  request_id: string;
  reason?: string;
};

export type SkillKey_NoParameter = Extract<
  SkillKey,
  | "aether_shield"
  | "agitate"
  | "alchemy"
  | "beacon_of_resolve"
  | "charge"
  | "cleave"
  | "darkblessing"
  | "dash"
  | "fanofknives"
  | "hardshell"
  | "invis"
  | "light"
  | "massproduction"
  | "massproductionpp"
  | "mcourage"
  | "mshield"
  | "paladin_aura"
  | "partyheal"
  | "pull"
  | "scare"
  | "selfheal"
  | "sinisterlaugh"
  | "stomp"
  | "warcry"
>;

export type SkillKey_TargetParameter = Extract<
  SkillKey,
  | "4fingers"
  | "absorb"
  | "arcane_needle"
  | "attack"
  | "burst"
  | "charm"
  | "cleansing_light"
  | "command"
  | "curse"
  | "guardians_oath"
  | "heal"
  | "huntersmark"
  | "intervene"
  | "magiport"
  | "mentalburst"
  | "mluck"
  | "pickpocket"
  | "piercingshot"
  | "purify"
  | "quickpunch"
  | "quickstab"
  | "reflection"
  | "rspeed"
  | "shield_slam"
  | "smash"
  | "snowball"
  | "supershot"
  | "taunt"
  | "zapperzap"
>;

export type SkillKey_ItemNeeded = Extract<SkillKey, "pcoat" | "shadowstrike">;

export type SkillKey_ItemAndTargetNeeded = Extract<
  SkillKey,
  "entangle" | "poisonarrow" | "revive" | "snowball"
>;
//  TODO: you can't supply coordinates to dash
// else if(name=="dash")
// 	{
// 		var d=character.direction;
// 		socket.emit("skill",{name:"dash",x:get_x(character)+[0,-40,40,0][d],y:get_y(character)+[40,0,0,-40][d]});
// 	}

export type SkillKey_CoordinatesNeeded = Extract<SkillKey, "blink">;

export type SkillTarget = string | { id: string };

declare global {
  function use_skill(name: "use_hp" | "use_mp"): Promise<unknown>;

  function use_skill(name: "magiport", target: SkillTarget): Promise<unknown>;

  function use_skill(name: "use_town"): Promise<unknown>;

  /** For destination, it's an array of [x, y] */
  function use_skill(
    name: SkillKey_CoordinatesNeeded,
    pos: [x: number, y: number]
  ): Promise<unknown>;

  // cburst with no target
  // var hostiles=get_nearby_hostiles({range:character.range-2,limit:12}),targets=[],mp=character.mp-200,hmp=parseInt(mp/hostiles.length);
  // 		hostiles.forEach(function(hostile){
  // 			targets.push([hostile.id,hmp]);
  // 		});

  /** The string is the ID of the target, the number is how much mana to spend on the attack */
  function use_skill(
    name: "cburst",
    targets: [target: SkillTarget, mana: number][]
  ): Promise<unknown>;

  // if(target && is_array(target))
  // 	for(var i=0;i<target.length;i++)
  // 	{
  // 		if(target[i] && target[i].id) target[i]=target[i].id; // "3shot", "5shot"
  // 		if(target[i] && target[i][0] && target[i][0].id) target[i][0]=target[i][0].id; // "cburst"
  // 	}

  /** if no target is supplied, it will find 3 targets in character.range-2 */
  function use_skill(name: "3shot"): Promise<Array<unknown>>;

  function use_skill(name: "3shot", targets: Tuple<SkillTarget, 1>): Promise<Tuple<unknown, 1>>;
  function use_skill(name: "3shot", targets: Tuple<SkillTarget, 2>): Promise<Tuple<unknown, 2>>;
  function use_skill(name: "3shot", targets: Tuple<SkillTarget, 3>): Promise<Tuple<unknown, 3>>;

  /** if no target is supplied, it will find 5 targets in character.range-2 */
  function use_skill(name: "5shot"): Promise<Array<unknown>>;

  function use_skill(name: "5shot", targets: Tuple<SkillTarget, 1>): Promise<Tuple<unknown, 1>>;
  function use_skill(name: "5shot", targets: Tuple<SkillTarget, 2>): Promise<Tuple<unknown, 2>>;
  function use_skill(name: "5shot", targets: Tuple<SkillTarget, 3>): Promise<Tuple<unknown, 3>>;
  function use_skill(name: "5shot", targets: Tuple<SkillTarget, 4>): Promise<Tuple<unknown, 4>>;
  function use_skill(name: "5shot", targets: Tuple<SkillTarget, 5>): Promise<Tuple<unknown, 5>>;

  function use_skill(name: "throw", target: SkillTarget, inventorySlot: number): Promise<unknown>;

  function use_skill(name: "energize", target: SkillTarget, mp: number): Promise<unknown>;

  // TODO: Skills accepting a target have `G.skills[name].target` set.
  // Object.entries(G.skills).filter(([x,y]) => y.target)
  // mtangle but it seems like it's a monster ability, and not a skill, type is monster
  // TODO: G.skills[name].target can be `true`, `"player"` or `"monster"`.

  /** Paladin Intervene (lv 60): pull up to 3 monsters off a friendly player and grant them Warded. */
  function use_skill(name: "intervene", target?: SkillTarget): Promise<InterveneSkillResult>;
  /** Paladin Command (Verdict Hammer): turn one idle or ally-attacking monster onto you (Compelled). */
  function use_skill(name: "command", target?: SkillTarget): Promise<CommandSkillResult>;
  /** Paladin Pull (Lodestar Aegis): turn all nearby monsters attacking friendly players onto you (Compelled). */
  function use_skill(name: "pull"): Promise<PullSkillResult>;

  /**
   * Skills expecting a target will default to the current target if none is explicitely specified.
   */
  function use_skill(name: SkillKey_TargetParameter, target?: SkillTarget): Promise<unknown>;
  function use_skill(name: SkillKey_ItemAndTargetNeeded, target?: SkillTarget): Promise<unknown>;

  function use_skill(name: SkillKey_NoParameter): Promise<unknown>;
  function use_skill(name: SkillKey_ItemNeeded): Promise<unknown>;

  /**
   * Fishing / mining wait for the gather outcome.
   * `found` means a bite/hit; `reward` / `num` / `item` mean an item was actually awarded.
   */
  function use_skill(
    name: "fishing" | "mining",
    target?: SkillTarget,
    extra_arg?: unknown,
    timeout_ms?: number
  ): Promise<GatherSkillResult>;

  // TODO: warp?
  // else if(name=="warp")
  // {
  // 	if(target && is_string(target) && !target[2]) target[2]=character.map;
  // 	else if(!target || !target[2] || is_string(target))
  // 	{
  // 		var trset=false;
  // 		for(var id in G.maps)
  // 		{
  // 			var map=G.maps[id];
  // 			if(map.ignore || map.instance) continue;
  // 			map.spawns.forEach(function(s){
  // 				if(trset) return;
  // 				if(Math.random()<0.02) trset=true,target=[s[0],s[1],id];
  // 			});
  // 		}
  // 		if(!trset) target=[Math.random()*100,Math.random()*100,"main"];
  // 	}
  // 	socket.emit("skill",{name:"warp",x:target[0],y:target[1],'in':target[2]});
  // }
}
