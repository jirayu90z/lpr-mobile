let configJson: any = [];
let allowAddBlacklist = false;
let permissions = {};
let isMockupData = false;

export function saveConfigJson(data: any): void {
  configJson = data;
}
export function getConfigJson(): any {
  return configJson;
}

export function clearConfigJson(): void {
  configJson = [];
}

export function setAllowBlacklist(bool: boolean) : void {
  allowAddBlacklist = bool;
}

export function getAllowBlacklist(): boolean {
  return allowAddBlacklist;
}

export function setPermissions(val: any): void {
  permissions = val;
}

export function getPermissions(): any {
  return permissions;
}

export function setIsMockupData(bool: boolean): void {
  isMockupData = bool;
}

export function getIsMockupData(): boolean {
  return isMockupData;
}
