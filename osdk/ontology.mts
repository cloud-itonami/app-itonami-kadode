import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kadode under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResignationCase = defineObject({
  apiName: "ResignationCase",
  displayName: "Resignation Case",
  pluralDisplayName: "Resignation Cases",
  description: "A worker's labour-exit situation, classified and tracked through the escalation ladder.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    employerName: str(),
    employmentType: str(),
    resignationDate: ts(),
    escalationLevel: int(),
    isNegotiationRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResignationDocument = defineObject({
  apiName: "ResignationDocument",
  displayName: "Resignation Document",
  pluralDisplayName: "Resignation Documents",
  description: "A content-addressed resignation document generated for the worker, citing statutory basis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    contentHash: str(),
    generatedAt: ts(),
    statutoryCitation: str(),
    isCharterClean: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEscalationRung = defineObject({
  apiName: "EscalationRung",
  displayName: "Escalation Rung",
  pluralDisplayName: "Escalation Rungs",
  description: "A rung on the escalation ladder from self-resignation through messenger relay to union and lawyer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rungLevel: int(),
    rungLabel: str(),
    isMessengerPermitted: bool(),
    requiresNegotiation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMessengerRelay = defineObject({
  apiName: "MessengerRelay",
  displayName: "Messenger Relay",
  pluralDisplayName: "Messenger Relays",
  description: "A relay event where kadode acts as a 使者 (messenger) transmitting an already-formed unilateral resignation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relayTimestamp: ts(),
    relayStatus: str(),
    isUnilateral: bool(),
    refusalReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the governor module to maintain the non-lawyer boundary and charter compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyCategory: str(),
    isActive: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoCoverage = defineObject({
  apiName: "MurakumoCoverage",
  displayName: "Murakumo Coverage",
  pluralDisplayName: "Murakumo Coverages",
  description: "Coverage report data from the murakumo module tracking test and generation coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coverageScore: dbl(),
    testCount: int(),
    generatedAt: ts(),
    isPassing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseHasDocument = defineLink({
  apiName: "caseHasDocument",
  one: {
    object: objResignationCase,
    metadata: {
      apiName: "documents",
      displayName: "documents",
      pluralDisplayName: "documents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResignationDocument,
    metadata: {
      apiName: "case",
      displayName: "case",
      pluralDisplayName: "case",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseAtRung = defineLink({
  apiName: "caseAtRung",
  one: {
    object: objResignationCase,
    metadata: {
      apiName: "currentRung",
      displayName: "currentRung",
      pluralDisplayName: "currentRung",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEscalationRung,
    metadata: {
      apiName: "cases",
      displayName: "cases",
      pluralDisplayName: "cases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseTriggeredRelay = defineLink({
  apiName: "caseTriggeredRelay",
  one: {
    object: objResignationCase,
    metadata: {
      apiName: "relayEvents",
      displayName: "relayEvents",
      pluralDisplayName: "relayEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMessengerRelay,
    metadata: {
      apiName: "case",
      displayName: "case",
      pluralDisplayName: "case",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRungEnforcedByPolicy = defineLink({
  apiName: "rungEnforcedByPolicy",
  one: {
    object: objEscalationRung,
    metadata: {
      apiName: "enforcingPolicies",
      displayName: "enforcingPolicies",
      pluralDisplayName: "enforcingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "rung",
      displayName: "rung",
      pluralDisplayName: "rung",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyCoversMurakumo = defineLink({
  apiName: "policyCoversMurakumo",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "coverageRecords",
      displayName: "coverageRecords",
      pluralDisplayName: "coverageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoCoverage,
    metadata: {
      apiName: "policy",
      displayName: "policy",
      pluralDisplayName: "policy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionClassifyResignationSituation = defineCreateObjectAction({
  objectType: objResignationCase,
  apiName: "classify-resignation-situation",
  displayName: "Classify Resignation Situation",
  description: "Classifies a worker's situation and assigns the appropriate escalation rung on the ladder.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    employerName: reqStr(),
    employmentType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateResignationDocument = defineCreateObjectAction({
  objectType: objResignationDocument,
  apiName: "generate-resignation-document",
  displayName: "Generate Resignation Document",
  description: "Generates a content-addressed resignation document citing the worker's statutory basis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    contentHash: reqStr(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchMessengerRelay = defineCreateObjectAction({
  objectType: objMessengerRelay,
  apiName: "dispatch-messenger-relay",
  displayName: "Dispatch Messenger Relay",
  description: "Relays an already-formed unilateral resignation as a 使者, refusing if negotiation is required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    relayTimestamp: reqTs(),
    relayStatus: reqStr(),
    isUnilateral: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "enforce-governor-policy",
  displayName: "Enforce Governor Policy",
  description: "Evaluates and enforces a policy rule against the current case state to maintain the non-lawyer boundary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    policyCategory: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitMurakumoCoverage = defineCreateObjectAction({
  objectType: objMurakumoCoverage,
  apiName: "emit-murakumo-coverage",
  displayName: "Emit Murakumo Coverage",
  description: "Generates a coverage report from test and generation runs via the murakumo module.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coverageScore: reqDbl(),
    testCount: reqInt(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
