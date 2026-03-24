/* tslint:disable */
/* eslint-disable */

export class InputFunction {
    free(): void;
    [Symbol.dispose](): void;
    eval(x: number, expression_variable: string): number;
    constructor(expression_string: string, expression_variable: string);
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_inputfunction_free: (a: number, b: number) => void;
    readonly inputfunction_eval: (a: number, b: number, c: number, d: number) => [number, number, number];
    readonly inputfunction_new: (a: number, b: number, c: number, d: number) => [number, number, number];
    readonly _critical_section_1_0_acquire: () => number;
    readonly _critical_section_1_0_release: (a: number) => void;
    readonly exp_rs_register_panic_handler: (a: number, b: number) => void;
    readonly expr_batch_add_expression: (a: number, b: number, c: number) => void;
    readonly expr_batch_add_expression_function: (a: number, b: number, c: number, d: number) => number;
    readonly expr_batch_add_variable: (a: number, b: number, c: number, d: number) => void;
    readonly expr_batch_arena_bytes: (a: number) => number;
    readonly expr_batch_clear: (a: number) => number;
    readonly expr_batch_evaluate: (a: number, b: number) => number;
    readonly expr_batch_evaluate_ex: (a: number, b: number, c: number) => void;
    readonly expr_batch_free: (a: number) => void;
    readonly expr_batch_get_result: (a: number, b: number) => number;
    readonly expr_batch_is_valid: (a: number, b: number) => void;
    readonly expr_batch_new: (a: number) => number;
    readonly expr_batch_remove_expression_function: (a: number, b: number) => number;
    readonly expr_batch_set_variable: (a: number, b: number, c: number) => number;
    readonly expr_context_add_function: (a: number, b: number, c: number, d: number) => number;
    readonly expr_context_free: (a: number) => void;
    readonly expr_context_get_native_function_name: (a: number, b: number, c: number, d: number) => number;
    readonly expr_context_native_function_count: (a: number) => number;
    readonly expr_context_new: () => number;
    readonly expr_context_new_empty: () => number;
    readonly expr_estimate_arena_size: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
