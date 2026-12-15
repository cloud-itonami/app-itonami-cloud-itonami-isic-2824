export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2824" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-282-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.heavyequipmanufacture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2824" as const;
export const ONTOLOGY_DISPLAY_NAME = "Heavy Equipment Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2824 — manufacture of machinery for mining, quarrying and construction, covering unit intake, design-rules verification, stability/braking-test screening, robot unit-dispatch a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/heavy-equip-manufacture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MachineryUnit": "entityId",
  "DesignRuleSet": "entityId",
  "StabilityTestRecord": "entityId",
  "RobotDispatchOrder": "entityId",
  "StabilityCertificate": "entityId",
  "ProductionPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-machinery-unit": {
    "objectType": "MachineryUnit",
    "primaryKey": "entityId"
  },
  "verify-design-rules": {
    "objectType": "MachineryUnit",
    "primaryKey": "entityId"
  },
  "conduct-stability-test": {
    "objectType": "StabilityTestRecord",
    "primaryKey": "entityId"
  },
  "dispatch-robot-task": {
    "objectType": "RobotDispatchOrder",
    "primaryKey": "entityId"
  },
  "issue-stability-certificate": {
    "objectType": "StabilityCertificate",
    "primaryKey": "entityId"
  },
  "advance-production-phase": {
    "objectType": "ProductionPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
