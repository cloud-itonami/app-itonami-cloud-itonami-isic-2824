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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2824 under ADR-2608130100 and ADR-0093.",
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

export const objMachineryUnit = defineObject({
  apiName: "MachineryUnit",
  displayName: "Machinery Unit",
  pluralDisplayName: "Machinery Units",
  description: "A single earth-moving or construction machine unit undergoing manufacturing lifecycle tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitModel: str(),
    serialNumber: str(),
    intakeTimestamp: ts(),
    productionStatus: str(),
    isStabilityCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignRuleSet = defineObject({
  apiName: "DesignRuleSet",
  displayName: "Design Rule Set",
  pluralDisplayName: "Design Rule Sets",
  description: "A jurisdiction-specific set of machinery design rules used for verification during manufacturing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    ruleVersion: str(),
    effectiveDate: ts(),
    ruleCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStabilityTestRecord = defineObject({
  apiName: "StabilityTestRecord",
  displayName: "Stability Test Record",
  pluralDisplayName: "Stability Test Records",
  description: "A record of stability and braking tests performed on a machinery unit during manufacturing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testType: str(),
    testTimestamp: ts(),
    loadCapacity: dbl(),
    brakingDistance: dbl(),
    hasDefect: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotDispatchOrder = defineObject({
  apiName: "RobotDispatchOrder",
  displayName: "Robot Dispatch Order",
  pluralDisplayName: "Robot Dispatch Orders",
  description: "An order to dispatch a robotic unit for assembly or testing tasks within the plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotId: str(),
    taskType: str(),
    dispatchTimestamp: ts(),
    estimatedDuration: int(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStabilityCertificate = defineObject({
  apiName: "StabilityCertificate",
  displayName: "Stability Certificate",
  pluralDisplayName: "Stability Certificates",
  description: "A certificate issued to a machinery unit confirming compliance with stability and braking standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuanceTimestamp: ts(),
    validityPeriod: int(),
    issuingAuthority: str(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionPhase = defineObject({
  apiName: "ProductionPhase",
  displayName: "Production Phase",
  pluralDisplayName: "Production Phases",
  description: "A defined phase in the heavy equipment manufacturing workflow tracked by the governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    isGated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitHasDesignRules = defineLink({
  apiName: "unitHasDesignRules",
  one: {
    object: objMachineryUnit,
    metadata: {
      apiName: "designRuleSets",
      displayName: "designRuleSets",
      pluralDisplayName: "designRuleSets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignRuleSet,
    metadata: {
      apiName: "machineryUnits",
      displayName: "machineryUnits",
      pluralDisplayName: "machineryUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitHasTestRecords = defineLink({
  apiName: "unitHasTestRecords",
  one: {
    object: objMachineryUnit,
    metadata: {
      apiName: "testRecords",
      displayName: "testRecords",
      pluralDisplayName: "testRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStabilityTestRecord,
    metadata: {
      apiName: "machineryUnits",
      displayName: "machineryUnits",
      pluralDisplayName: "machineryUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestRecordYieldsCertificate = defineLink({
  apiName: "testRecordYieldsCertificate",
  one: {
    object: objStabilityTestRecord,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStabilityCertificate,
    metadata: {
      apiName: "testRecords",
      displayName: "testRecords",
      pluralDisplayName: "testRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchOrderTargetsUnit = defineLink({
  apiName: "dispatchOrderTargetsUnit",
  one: {
    object: objRobotDispatchOrder,
    metadata: {
      apiName: "targetUnits",
      displayName: "targetUnits",
      pluralDisplayName: "targetUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineryUnit,
    metadata: {
      apiName: "dispatchOrders",
      displayName: "dispatchOrders",
      pluralDisplayName: "dispatchOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseContainsUnit = defineLink({
  apiName: "phaseContainsUnit",
  one: {
    object: objProductionPhase,
    metadata: {
      apiName: "units",
      displayName: "units",
      pluralDisplayName: "units",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineryUnit,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMachineryUnit = defineCreateObjectAction({
  objectType: objMachineryUnit,
  apiName: "register-machinery-unit",
  displayName: "Register Machinery Unit",
  description: "Registers a new machinery unit into the manufacturing pipeline for tracking and governance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitModel: reqStr(),
    serialNumber: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyDesignRules = defineCreateObjectAction({
  objectType: objMachineryUnit,
  apiName: "verify-design-rules",
  displayName: "Verify Design Rules",
  description: "Runs jurisdiction-specific design rule verification against a machinery unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitModel: reqStr(),
    serialNumber: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductStabilityTest = defineCreateObjectAction({
  objectType: objStabilityTestRecord,
  apiName: "conduct-stability-test",
  displayName: "Conduct Stability Test",
  description: "Creates a new stability and braking test record for a machinery unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testType: reqStr(),
    testTimestamp: reqTs(),
    loadCapacity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotTask = defineCreateObjectAction({
  objectType: objRobotDispatchOrder,
  apiName: "dispatch-robot-task",
  displayName: "Dispatch Robot Task",
  description: "Issues a dispatch order to assign a robotic unit to an assembly or testing task.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotId: reqStr(),
    taskType: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueStabilityCertificate = defineCreateObjectAction({
  objectType: objStabilityCertificate,
  apiName: "issue-stability-certificate",
  displayName: "Issue Stability Certificate",
  description: "Finalizes and issues a stability certificate for a machinery unit that has passed all tests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuanceTimestamp: reqTs(),
    validityPeriod: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProductionPhase = defineCreateObjectAction({
  objectType: objProductionPhase,
  apiName: "advance-production-phase",
  displayName: "Advance Production Phase",
  description: "Transitions a machinery unit to the next production phase after governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
