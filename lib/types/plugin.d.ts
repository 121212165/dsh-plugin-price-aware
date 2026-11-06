/**
 * dsh wiring for the price-aware plugin.
 *
 * Everything that decides a number lives in the pure modules (pricing/, ledger,
 * gate, estimate, balance, advice); this file only moves events and renders text.
 */
import type { Context } from '@deepseek-ai/cordis';
import Schema from '@deepseek-ai/schemastery';
import { type PriceAwareConfig } from './config.ts';
export declare const name = "price-aware";
/**
 * Service names are the strings each service passes to cordis' `Service`
 * constructor — `systemPrompt` and `sessions`, not the package names
 * `system-prompt` / `session`. A name that resolves to no implementation makes
 * cordis mark the plugin inactive, so apply() is never called and nothing errors.
 */
export declare const inject: string[];
export interface Config extends PriceAwareConfig {
}
export declare const Config: Schema<Schemastery.ObjectS<NoInfer<{
    enabled: Schema<boolean, boolean, "defined">;
    mode: Schema<"custom" | "economy" | "max" | "normal", "custom" | "economy" | "max" | "normal", "defined">;
    sessionCapMajor: Schema<number, number, "defined">;
    warnPercent: Schema<number, number, "defined">;
    taskAskMajor: Schema<number, number, "defined">;
    balanceFloorMajor: Schema<number, number, "defined">;
    currency: Schema<"CNY" | "USD" | "auto", "CNY" | "USD" | "auto", "defined">;
    balanceCheck: Schema<boolean, boolean, "defined">;
    balanceTtlSeconds: Schema<number, number, "defined">;
    apiKeyEnv: Schema<string[], string[], "defined">;
    baseUrl: Schema<string, string, "defined">;
    prices: Schema<({
        id?: string | null;
        currency?: "CNY" | "EUR" | "USD" | null;
        perMillion?: ({
            cacheRead?: number | null;
            uncachedInput?: number | null;
            output?: number | null;
        } & import("@deepseek-ai/cosmokit").Dict) | null;
        peakMultiplier?: number | null;
        contextTokens?: number | null;
        maxOutputTokens?: number | null;
        aliases?: string[] | null;
        note?: string | null;
    } & import("@deepseek-ai/cosmokit").Dict)[], Schemastery.ObjectT<NoInfer<{
        id: Schema<string, string, "plain">;
        currency: Schema<"CNY" | "EUR" | "USD", "CNY" | "EUR" | "USD", "defined">;
        perMillion: Schema<Schemastery.ObjectS<NoInfer<{
            cacheRead: Schema<number, number, "plain">;
            uncachedInput: Schema<number, number, "plain">;
            output: Schema<number, number, "plain">;
        }>>, Schemastery.ObjectT<NoInfer<{
            cacheRead: Schema<number, number, "plain">;
            uncachedInput: Schema<number, number, "plain">;
            output: Schema<number, number, "plain">;
        }>>, "plain">;
        peakMultiplier: Schema<number, number, "plain">;
        contextTokens: Schema<number, number, "defined">;
        maxOutputTokens: Schema<number, number, "defined">;
        aliases: Schema<string[], string[], "defined">;
        note: Schema<string, string, "defined">;
    }>>[], "defined">;
    holidays: Schema<string[], string[], "defined">;
    reconThresholdMajor: Schema<number, number, "defined">;
    injectIntoPrompt: Schema<boolean, boolean, "defined">;
}>>, Schemastery.ObjectT<NoInfer<{
    enabled: Schema<boolean, boolean, "defined">;
    mode: Schema<"custom" | "economy" | "max" | "normal", "custom" | "economy" | "max" | "normal", "defined">;
    sessionCapMajor: Schema<number, number, "defined">;
    warnPercent: Schema<number, number, "defined">;
    taskAskMajor: Schema<number, number, "defined">;
    balanceFloorMajor: Schema<number, number, "defined">;
    currency: Schema<"CNY" | "USD" | "auto", "CNY" | "USD" | "auto", "defined">;
    balanceCheck: Schema<boolean, boolean, "defined">;
    balanceTtlSeconds: Schema<number, number, "defined">;
    apiKeyEnv: Schema<string[], string[], "defined">;
    baseUrl: Schema<string, string, "defined">;
    prices: Schema<({
        id?: string | null;
        currency?: "CNY" | "EUR" | "USD" | null;
        perMillion?: ({
            cacheRead?: number | null;
            uncachedInput?: number | null;
            output?: number | null;
        } & import("@deepseek-ai/cosmokit").Dict) | null;
        peakMultiplier?: number | null;
        contextTokens?: number | null;
        maxOutputTokens?: number | null;
        aliases?: string[] | null;
        note?: string | null;
    } & import("@deepseek-ai/cosmokit").Dict)[], Schemastery.ObjectT<NoInfer<{
        id: Schema<string, string, "plain">;
        currency: Schema<"CNY" | "EUR" | "USD", "CNY" | "EUR" | "USD", "defined">;
        perMillion: Schema<Schemastery.ObjectS<NoInfer<{
            cacheRead: Schema<number, number, "plain">;
            uncachedInput: Schema<number, number, "plain">;
            output: Schema<number, number, "plain">;
        }>>, Schemastery.ObjectT<NoInfer<{
            cacheRead: Schema<number, number, "plain">;
            uncachedInput: Schema<number, number, "plain">;
            output: Schema<number, number, "plain">;
        }>>, "plain">;
        peakMultiplier: Schema<number, number, "plain">;
        contextTokens: Schema<number, number, "defined">;
        maxOutputTokens: Schema<number, number, "defined">;
        aliases: Schema<string[], string[], "defined">;
        note: Schema<string, string, "defined">;
    }>>[], "defined">;
    holidays: Schema<string[], string[], "defined">;
    reconThresholdMajor: Schema<number, number, "defined">;
    injectIntoPrompt: Schema<boolean, boolean, "defined">;
}>>, "plain">;
export declare function apply(ctx: Context, config: Config): void;
//# sourceMappingURL=plugin.d.ts.map