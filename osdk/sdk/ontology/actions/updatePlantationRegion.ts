import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updatePlantationRegion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isActiveRegion: {
      displayName: 'IsActiveRegion';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provinceCode: {
      displayName: 'ProvinceCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regionEstablished: {
      displayName: 'RegionEstablished';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    regionName: {
      displayName: 'RegionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAreaHectares: {
      displayName: 'TotalAreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
  };

  /**
   * Updates the area, status, or administrative details of a palm oil plantation region.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActiveRegion?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provinceCode: ActionParam.PrimitiveType<'string'>;

    readonly regionEstablished?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly regionName: ActionParam.PrimitiveType<'string'>;

    readonly totalAreaHectares: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the area, status, or administrative details of a palm oil plantation region.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updatePlantationRegion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updatePlantationRegion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the area, status, or administrative details of a palm oil plantation region.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActiveRegion]
 * @param {ActionParam.PrimitiveType<"string">} provinceCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [regionEstablished]
 * @param {ActionParam.PrimitiveType<"string">} regionName
 * @param {ActionParam.PrimitiveType<"double">} totalAreaHectares
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updatePlantationRegion extends ActionDefinition<updatePlantationRegion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updatePlantationRegion';
    description: 'Updates the area, status, or administrative details of a palm oil plantation region.';
    displayName: 'Update Plantation Region';
    modifiedEntities: {
      PlantationRegion: {
        created: true;
        modified: false;
      };
    };
    parameters: updatePlantationRegion.ParamsDefinition;
    rid: 'ri.action.update-plantation-region';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-plantation-region';

    signatures: updatePlantationRegion.Signatures;
  };
  apiName: 'updatePlantationRegion';
  type: 'action';
  unsanitizedApiName: 'update-plantation-region';
  osdkMetadata: typeof $osdkMetadata;
}

export const updatePlantationRegion: updatePlantationRegion = {
  apiName: 'updatePlantationRegion',
  type: 'action',
  unsanitizedApiName: 'update-plantation-region',
  osdkMetadata: $osdkMetadata,
};
