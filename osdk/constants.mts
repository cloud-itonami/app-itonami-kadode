export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kadode" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kadode-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kadoderesignationrelay" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKadode" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kadode Resignation Relay Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a labour-resignation concierge that classifies worker situations, generates resignation documents, and relays unilateral resignations as a messenger within a strict non-lawyer boundary." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kadodeResignationRelayToRepositoryAnchor",
    "fromObject": "ResignationCase",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kadodeResignationRelayToCanonicalParent",
    "fromObject": "ResignationCase",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/kadode-resignation-relay-osdk/1" as const;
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
  "MessengerRelay": "entityId",
  "EscalationRung": "entityId",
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
