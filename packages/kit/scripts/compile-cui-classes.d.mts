export declare const STATIC_VALUE_ATTRS: ReadonlySet<string>;
export declare const STATIC_BOOL_ATTRS: ReadonlySet<string>;
export declare const DYNAMIC_STATE_ATTRS: ReadonlySet<string>;

export interface ClassCompilerInput {
  filename: string;
  css: string;
  isBase?: boolean;
}

export interface ClassCompilerOptions {
  rolesCssPath?: string;
  extraReserved?: Iterable<string>;
}

export interface CompileCssOptions {
  filename?: string;
  isBase?: boolean;
  nativeState?: boolean;
  stripLayerPreamble?: boolean;
  extraReservedClasses?: Iterable<string>;
}

export interface CompileMarkupOptions {
  extraReservedClasses?: Iterable<string>;
}

export interface ClassCompiler {
  readonly disambiguatedTokens: ReadonlySet<string>;
  readonly knownSlots: ReadonlySet<string>;
  readonly compiledClasses: ReadonlySet<string>;
  readonly reservedClasses: ReadonlySet<string>;
  getClassForSlot(slot: string): string;
  getClassForAttr(slot: string, attr: string, value?: string | null): string;
  compileCss(cssText: string, opts?: CompileCssOptions): { css: string; classes: Set<string> };
  compileMarkup(markup: string, opts?: CompileMarkupOptions): { html: string; classes: Set<string> };
}

export declare function loadReservedClasses(
  rolesCssPath?: string,
  extraReserved?: Iterable<string>,
): Set<string>;

export declare function createClassCompiler(
  cssInputs: readonly ClassCompilerInput[],
  options?: ClassCompilerOptions,
): ClassCompiler;

export declare function withNativeStateSelector(selector: string): string;
export declare function withNativeStateCss(css: string): string;
export declare function pruneCompiledCss(
  css: string,
  presentCuiClasses: ReadonlySet<string>,
  opts?: { filename?: string },
): string;
export declare function pruneThemeTokens(
  themeCss: string,
  bridgeCss: string,
  downstreamCss: string,
  opts?: { extraText?: string; seedCoreCui?: boolean },
): string;
export declare function pruneUnusedKeyframes(css: string): string;
export declare function formatCssOneRulePerLine(
  css: string,
  opts?: { includeLayerPreamble?: boolean; filename?: string },
): string;
