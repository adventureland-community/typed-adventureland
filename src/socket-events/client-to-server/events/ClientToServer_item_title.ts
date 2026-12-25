import { ItemInfo, ItemInfoPValues } from "../../../items";

export type ClientToServer_item_title = {
  num: number;
  title: ItemInfoPValues | string;
  item?: ItemInfo | null;
};
