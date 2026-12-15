import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logExportShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationCountry: {
      displayName: 'DestinationCountry';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCustomsCleared: {
      displayName: 'IsCustomsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shipmentDate: {
      displayName: 'ShipmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shipmentReference: {
      displayName: 'ShipmentReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    volumeTonnes: {
      displayName: 'VolumeTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records a new palm oil export shipment with volume, destination, and customs tracking data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCountry: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCustomsCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shipmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shipmentReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeTonnes: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new palm oil export shipment with volume, destination, and customs tracking data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logExportShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logExportShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new palm oil export shipment with volume, destination, and customs tracking data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationCountry
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCustomsCleared]
 * @param {ActionParam.PrimitiveType<"timestamp">} [shipmentDate]
 * @param {ActionParam.PrimitiveType<"string">} shipmentReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} volumeTonnes
 */
export interface logExportShipment extends ActionDefinition<logExportShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logExportShipment';
    description: 'Records a new palm oil export shipment with volume, destination, and customs tracking data.';
    displayName: 'Log Export Shipment';
    modifiedEntities: {
      ExportShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: logExportShipment.ParamsDefinition;
    rid: 'ri.action.log-export-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-export-shipment';

    signatures: logExportShipment.Signatures;
  };
  apiName: 'logExportShipment';
  type: 'action';
  unsanitizedApiName: 'log-export-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const logExportShipment: logExportShipment = {
  apiName: 'logExportShipment',
  type: 'action',
  unsanitizedApiName: 'log-export-shipment',
  osdkMetadata: $osdkMetadata,
};
