import { ReskinType } from "../types";

export const RESKIN_TYPES: ReskinType[] = [
  "stick_attacker",
  "stick_goalie",
  "net",
  "puck",
  "rink_ice",
  "jersey_torso",
  "jersey_groin",
  "legpad",
  "helmet",
  "goalie_mask",
  "tape",
];

// Puck b1676 winds stick tape in code, so these per-part tape images no longer map onto
// anything. Still listed so existing packs open and show them; new reskins can't pick them.
export const LEGACY_RESKIN_TYPES: ReskinType[] = [
  "tape_attacker_blade",
  "tape_attacker_shaft",
  "tape_goalie_blade",
  "tape_goalie_shaft",
];

// Shown under the type picker for types that need a note.
export const RESKIN_TYPE_HINTS: Partial<Record<ReskinType, string>> = {
  tape:
    "One square tile = one tape width, repeated along the tape. Make it tile left to right, and keep important art out of the top 35%, which the next lap covers. The template is on the TRL wiki, under How to Reskin - Texture Templates and Guides.",
};

export const RESKIN_TYPE_LABELS: Record<ReskinType, string> = {
  stick_attacker: "Stick (Attacker)",
  stick_goalie: "Stick (Goalie)",
  net: "Net",
  puck: "Puck",
  rink_ice: "Rink Ice",
  jersey_torso: "Jersey (Torso)",
  jersey_groin: "Jersey (Groin)",
  legpad: "Leg Pad",
  helmet: "Helmet",
  goalie_mask: "Goalie Mask",
  tape: "Tape",
  tape_attacker_blade: "Tape (Attacker Blade, legacy)",
  tape_attacker_shaft: "Tape (Attacker Shaft, legacy)",
  tape_goalie_blade: "Tape (Goalie Blade, legacy)",
  tape_goalie_shaft: "Tape (Goalie Shaft, legacy)",
};

export const RESKIN_TYPE_FOLDERS: Record<ReskinType, string> = {
  stick_attacker: "textures/sticks/attacker",
  stick_goalie: "textures/sticks/goalie",
  net: "textures/net",
  puck: "textures/pucks",
  rink_ice: "textures/ice",
  jersey_torso: "textures/jersey",
  jersey_groin: "textures/jersey",
  legpad: "textures/legpad",
  helmet: "textures/helmet",
  goalie_mask: "textures/goalie-mask",
  tape: "textures/tape",
  tape_attacker_blade: "textures/tape/attacker-blade",
  tape_attacker_shaft: "textures/tape/attacker-shaft",
  tape_goalie_blade: "textures/tape/goalie-blade",
  tape_goalie_shaft: "textures/tape/goalie-shaft",
};

export const MIN_IMAGE_RESOLUTION = 512;
export const MAX_IMAGE_RESOLUTION = 2048;
export const IMAGE_RESOLUTION_INCREMENT = 16;
export const VALID_IMAGE_FORMATS = [".png"];

// Rink ice uses a 2:1 aspect ratio (width = 2 * height) and supports much higher resolutions
export const RINK_ICE_MIN_WIDTH = 1024;
export const RINK_ICE_MAX_WIDTH = 8192;

/**
 * Get the display label for a reskin type, handling unknown types gracefully
 */
export function getReskinTypeLabel(type: ReskinType | string): string {
  if (typeof type === "string" && type in RESKIN_TYPE_LABELS) {
    return RESKIN_TYPE_LABELS[type as ReskinType];
  }
  // For unknown types, format as "Unknown (type_name)"
  return `Unknown (${type})`;
}

export const PUCK_GAME_NAME = "Puck";
export const DEFAULT_GAME_PATH = "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Puck";
// On macOS the game folder is the one containing Puck.app, matching how the mod
// itself resolves the install (bundle parent), so reskinpacks/Plugins sit beside it.
export const MAC_STEAM_PATH = "Library/Application Support/Steam";
export const RESKINPACKS_FOLDER = "reskinpacks";

/** Puck's Steam App ID, used for both workshop scanning and UGC uploads. */
export const PUCK_APP_ID = 2994020;

// Steam Workshop preview image limits.
export const WORKSHOP_PREVIEW_MAX_BYTES = 1024 * 1024; // Steam's hard 1MB limit
export const WORKSHOP_PREVIEW_MAX_DIMENSION = 1024; // cap we downscale to when recompressing
export const WORKSHOP_PREVIEW_FORMATS = [".png", ".jpg", ".jpeg", ".gif"];

// Official Puck Workshop tag categories (plus per-build tags like "B1153",
// which are offered dynamically from the detected game build).
/** The tag every reskin pack gets selected by default. */
export const WORKSHOP_DEFAULT_TAG = "Resource Pack";
/** Category chips offered for reskin packs. */
export const WORKSHOP_RESKIN_TAGS = ["Resource Pack", "Client-sided"];
/** Category chips offered for generic mod/plugin uploads. */
export const WORKSHOP_MOD_TAGS = ["Mod", "Client-sided", "Server-sided"];
