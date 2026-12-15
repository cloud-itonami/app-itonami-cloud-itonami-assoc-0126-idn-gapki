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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-0126-idn-gapki under ADR-2608130100 and ADR-0093.",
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

export const objAssociationMember = defineObject({
  apiName: "AssociationMember",
  displayName: "Association Member",
  pluralDisplayName: "Association Members",
  description: "A corporate entity that holds membership in GAPKI, representing a palm oil plantation, mill, or trading company.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    membershipTier: str(),
    registrationDate: ts(),
    annualProductionTonnes: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndustryRegulation = defineObject({
  apiName: "IndustryRegulation",
  displayName: "Industry Regulation",
  pluralDisplayName: "Industry Regulations",
  description: "A regulatory rule or policy issued by GAPKI or referenced by Indonesian authorities governing the palm oil sector under ISIC 0126.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulationCode: str(),
    regulationTitle: str(),
    issuingAuthority: str(),
    effectiveDate: ts(),
    isicCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An auditable fact record documenting a member's compliance status against a specific industry regulation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factSummary: str(),
    complianceStatus: str(),
    auditDate: ts(),
    severityScore: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantationRegion = defineObject({
  apiName: "PlantationRegion",
  displayName: "Plantation Region",
  pluralDisplayName: "Plantation Regions",
  description: "A geographic region in Indonesia where palm oil plantations are concentrated, used to segment member activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionName: str(),
    provinceCode: str(),
    totalAreaHectares: dbl(),
    regionEstablished: ts(),
    isActiveRegion: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExportShipment = defineObject({
  apiName: "ExportShipment",
  displayName: "Export Shipment",
  pluralDisplayName: "Export Shipments",
  description: "A record of a palm oil export shipment tracked under GAPKI oversight and ISIC 0126 classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentReference: str(),
    destinationCountry: str(),
    volumeTonnes: dbl(),
    shipmentDate: ts(),
    isCustomsCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberRegulationObligation = defineLink({
  apiName: "memberRegulationObligation",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "regulations",
      displayName: "regulations",
      pluralDisplayName: "regulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRegulation,
    metadata: {
      apiName: "members",
      displayName: "members",
      pluralDisplayName: "members",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulationComplianceRecord = defineLink({
  apiName: "regulationComplianceRecord",
  one: {
    object: objIndustryRegulation,
    metadata: {
      apiName: "complianceFacts",
      displayName: "complianceFacts",
      pluralDisplayName: "complianceFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "regulation",
      displayName: "regulation",
      pluralDisplayName: "regulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberPlantationRegion = defineLink({
  apiName: "memberPlantationRegion",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "regions",
      displayName: "regions",
      pluralDisplayName: "regions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantationRegion,
    metadata: {
      apiName: "members",
      displayName: "members",
      pluralDisplayName: "members",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegionExportShipment = defineLink({
  apiName: "regionExportShipment",
  one: {
    object: objPlantationRegion,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExportShipment,
    metadata: {
      apiName: "region",
      displayName: "region",
      pluralDisplayName: "region",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberExportShipment = defineLink({
  apiName: "memberExportShipment",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExportShipment,
    metadata: {
      apiName: "members",
      displayName: "members",
      pluralDisplayName: "members",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAssociationMember = defineCreateObjectAction({
  objectType: objAssociationMember,
  apiName: "register-association-member",
  displayName: "Register Association Member",
  description: "Registers a new corporate entity as a GAPKI member with tier assignment and initial production data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    membershipTier: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "record-compliance-fact",
  displayName: "Record Compliance Fact",
  description: "Logs an auditable compliance finding against a member's adherence to a specific industry regulation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factSummary: reqStr(),
    complianceStatus: reqStr(),
    auditDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdatePlantationRegion = defineCreateObjectAction({
  objectType: objPlantationRegion,
  apiName: "update-plantation-region",
  displayName: "Update Plantation Region",
  description: "Updates the area, status, or administrative details of a palm oil plantation region.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionName: reqStr(),
    provinceCode: reqStr(),
    totalAreaHectares: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogExportShipment = defineCreateObjectAction({
  objectType: objExportShipment,
  apiName: "log-export-shipment",
  displayName: "Log Export Shipment",
  description: "Records a new palm oil export shipment with volume, destination, and customs tracking data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentReference: reqStr(),
    destinationCountry: reqStr(),
    volumeTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "verify-compliance-fact",
  displayName: "Verify Compliance Fact",
  description: "Marks a compliance fact as independently verified by an auditor or third-party assessor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factSummary: reqStr(),
    complianceStatus: reqStr(),
    auditDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
