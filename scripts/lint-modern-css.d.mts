export interface ModernCssIssue {
  rule: string;
  message: string;
}
export interface TokenApiSpec {
  documentedCoreTokens: Set<string>;
  documentedComponentTokens: Set<string>;
  documentedTokens: Set<string>;
  bridgeMap: Map<string, string[]>;
  allowedPublicCuiTokens: Set<string>;
}
export const CALC_HACK_EXEMPT_FILES: ReadonlyMap<string, string>;
export function loadTokenApiSpec(repoRoot?: string): TokenApiSpec;
export function loadAllowedPublicCuiTokens(kitSrcDir?: string): Set<string>;
export function checkModernCssSource(
  relPath: string,
  css: string,
  options?: {
    allowedPublicCuiTokens?: Set<string>;
    tokenApiSpec?: TokenApiSpec;
    baseCss?: string | null;
  },
): ModernCssIssue[];
export function runModernCssGuard(
  repoRoot?: string,
  baseRef?: string,
): {
  checked: number;
  issues: ModernCssIssue[];
};
