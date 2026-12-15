export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kadode" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kadode-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kadodelaborexit" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKadode" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kadode Labour-Exit Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a labour-resignation concierge that classifies a worker's situation, generates lawful resignation documents, and relays an already-formed unilateral resignation as a messenger (使者) within" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kadode-labor-exit-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResignationCase": "entityId",
  "ResignationDocument": "entityId",
  "EscalationRung": "entityId",
  "MessengerRelay": "entityId",
  "GovernorPolicy": "entityId",
  "MurakumoCoverage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "classify-resignation-situation": {
    "objectType": "ResignationCase",
    "primaryKey": "entityId"
  },
  "generate-resignation-document": {
    "objectType": "ResignationDocument",
    "primaryKey": "entityId"
  },
  "dispatch-messenger-relay": {
    "objectType": "MessengerRelay",
    "primaryKey": "entityId"
  },
  "enforce-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "emit-murakumo-coverage": {
    "objectType": "MurakumoCoverage",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
