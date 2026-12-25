import { ItemKey } from "../../../G";

export type ClientToServer_buy_with_cash = {
  name: ItemKey;
  quantity?: number;
  request_id?: string;
};
