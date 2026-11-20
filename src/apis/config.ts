let configJson: any = [];
let allowAddBlacklist = false;
let permissions = {};
let isMockupData = false;

export function saveConfigJson(data: any) {
  configJson = data;
}
export function getConfigJson() {
  return configJson;
}

export function clearConfigJson() {
  configJson = [];
}

export function setAllowBlacklist(bool: boolean) {
  allowAddBlacklist = bool;
}

export function getAllowBlacklist() {
  return allowAddBlacklist;
}

export function setPermissions(val: any) {
  permissions = val;
}

export function getPermissions() {
  return permissions;
}

export function setIsMockupData(bool: boolean) {
  isMockupData = bool;
}

export function getIsMockupData() {
  return isMockupData;
}
