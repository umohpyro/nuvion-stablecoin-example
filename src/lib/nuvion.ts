import "server-only";
import { Nuvion, type AccountDetails, type Transfer } from "@umohpyro/nuvion";
import { getConfig } from "@/lib/config";
import { pickable } from "@/lib/entities";

/** The SDK client for a given key, for the Settings page while the visitor is still connecting. */
export const nuvionAs = (apiKey: string) => new Nuvion({ apiKey, environment: "sandbox" });

/** The SDK client with the visitor's own key. Server-only: the key never reaches the browser. */
export const nuvion = async () => nuvionAs((await getConfig()).apiKey);

/** The entities a visitor can pick from. A key's accounts, asked for without `entity_id`, are its own entity's. */
export async function listEntities(apiKey: string) {
  const api = nuvionAs(apiKey);
  const [accounts, listed] = await Promise.all([api.accounts.list({ limit: 1 }), api.entities.list({ limit: 50 })]);
  const ownId = accounts.data[0]?.entity_id;
  return pickable(ownId ? (await api.entities.get(ownId)).entity : undefined, listed.data);
}

/* ---------- Types: only the fields this app reads ---------- */

export interface ApiAccount {
  id: string;
  entity_id: string;
  currency: string;
  display_name: string;
  nuvion_ban: string;
  balance: { current: number; available: number };
}

export interface ApiAccountDetails extends AccountDetails {
  id: string;
  account_id: string;
  /** For a stablecoin account this is the wallet address. */
  account_number: string;
  status: string;
  asset_type: "fiat" | "stablecoin";
  chain?: string;
  currency: string;
}

export type TransferStatus = "new" | "pending" | "successful" | "failed";

export interface ApiTransfer extends Transfer {
  id: string;
  account_id: string;
  amount: number;
  currency: string;
  status: TransferStatus;
  status_reason?: string;
  type: "inflow" | "outflow";
  payment_type: string;
  narration: string;
  applicable_fee: number;
  unique_reference: string;
  meta?: { fx_quote_id?: string };
  created: number;
  updated: number;
}

export interface FxQuote {
  id: string;
  from: string;
  to: string;
  amount_from: number;
  amount_to: number;
  rate: number;
  quote: { status: "active" | "used" | "expired"; expires_at: number; valid_for: number };
}

export interface Counterparty {
  id: string;
  nickname?: string;
}

export interface PaymentDetail {
  id: string;
  payment_method: string;
  currency: string;
  account_number?: string;
  wallet_address?: string;
  blockchain_network?: string;
}
