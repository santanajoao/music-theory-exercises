export interface IdentifyTriadSettings {
  includeAccidentals: boolean;
  includeDiminishedAndAugmented: boolean;
  includeSuspended: boolean;
}

export const DEFAULT_IDENTIFY_TRIAD_SETTINGS: IdentifyTriadSettings = {
  includeAccidentals: false,
  includeDiminishedAndAugmented: false,
  includeSuspended: false,
};
