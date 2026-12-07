// Stand-in for agent-hive's src/config.js, which output-scan.ts imports only for knownSecrets().
// pi-vm never calls knownSecrets(): scan.ts passes the host's secret values in explicitly.
export const PROVIDERS = {};
export function providerKey() { return undefined; }
export function setting() { return undefined; }
