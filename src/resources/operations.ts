import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { acceptSchema, type Accept } from "../models/accept.js";
import { badGatewayExceptionSchema, type BadGatewayException } from "../models/bad-gateway-exception.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createNodeRegistrationScriptResponseSchema,
  type CreateNodeRegistrationScriptResponse,
} from "../models/create-node-registration-script-response.js";
import {
  createPartnerInputResponseSchema,
  type CreatePartnerInputResponse,
} from "../models/create-partner-input-response.js";
import {
  describeInputDeviceThumbnailResponseSchema,
  type DescribeInputDeviceThumbnailResponse,
} from "../models/describe-input-device-thumbnail-response.js";
import {
  describeThumbnailsResponseSchema,
  type DescribeThumbnailsResponse,
} from "../models/describe-thumbnails-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  gatewayTimeoutExceptionSchema,
  type GatewayTimeoutException,
} from "../models/gateway-timeout-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  prodChannelsChannelClassRequestSchema,
  type ProdChannelsChannelClassRequest,
} from "../models/prod-channels-channel-class-request.js";
import {
  prodChannelsRestartChannelPipelinesRequestSchema,
  type ProdChannelsRestartChannelPipelinesRequest,
} from "../models/prod-channels-restart-channel-pipelines-request.js";
import {
  prodClustersNodeRegistrationScriptRequestSchema,
  type ProdClustersNodeRegistrationScriptRequest,
} from "../models/prod-clusters-node-registration-script-request.js";
import {
  prodClustersNodesStateRequestSchema,
  type ProdClustersNodesStateRequest,
} from "../models/prod-clusters-nodes-state-request.js";
import {
  prodInputDevicesRebootRequestSchema,
  type ProdInputDevicesRebootRequest,
} from "../models/prod-input-devices-reboot-request.js";
import {
  prodInputDevicesTransferRequestSchema,
  type ProdInputDevicesTransferRequest,
} from "../models/prod-input-devices-transfer-request.js";
import {
  prodInputsPartnersRequestSchema,
  type ProdInputsPartnersRequest,
} from "../models/prod-inputs-partners-request.js";
import {
  prodOfferingsPurchaseRequestSchema,
  type ProdOfferingsPurchaseRequest,
} from "../models/prod-offerings-purchase-request.js";
import {
  prodSignalMapsMonitorDeploymentRequestSchema,
  type ProdSignalMapsMonitorDeploymentRequest,
} from "../models/prod-signal-maps-monitor-deployment-request.js";
import {
  purchaseOfferingResponseSchema,
  type PurchaseOfferingResponse,
} from "../models/purchase-offering-response.js";
import {
  restartChannelPipelinesResponseSchema,
  type RestartChannelPipelinesResponse,
} from "../models/restart-channel-pipelines-response.js";
import {
  startDeleteMonitorDeploymentResponseSchema,
  type StartDeleteMonitorDeploymentResponse,
} from "../models/start-delete-monitor-deployment-response.js";
import {
  startMonitorDeploymentResponseSchema,
  type StartMonitorDeploymentResponse,
} from "../models/start-monitor-deployment-response.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  unprocessableEntityExceptionSchema,
  type UnprocessableEntityException,
} from "../models/unprocessable-entity-exception.js";
import {
  updateChannelClassResponseSchema,
  type UpdateChannelClassResponse,
} from "../models/update-channel-class-response.js";
import {
  updateNodeStateResponseSchema,
  type UpdateNodeStateResponse,
} from "../models/update-node-state-response.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Input Device Transfer
   *
   * @remarks
   * Accept an incoming input device transfer. The ownership of the device will transfer to your AWS
   * account.
   *
   * @returns Success
   *
   * @throws {@link Operations.AcceptInputDeviceTransferError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptInputDeviceTransfer(
    request: Operations.AcceptInputDeviceTransferRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AcceptInputDeviceTransferError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/inputDevices/{InputDeviceId}/accept"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputDeviceId", value: request.inputDeviceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AcceptInputDeviceTransferError,
      },
      options,
    );
  }

  /**
   * Cancel Input Device Transfer
   *
   * @remarks
   * Cancel an input device transfer that you have requested.
   *
   * @returns Success
   *
   * @throws {@link Operations.CancelInputDeviceTransferError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelInputDeviceTransfer(
    request: Operations.CancelInputDeviceTransferRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.CancelInputDeviceTransferError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/inputDevices/{InputDeviceId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputDeviceId", value: request.inputDeviceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.CancelInputDeviceTransferError,
      },
      options,
    );
  }

  /**
   * Create Node Registration Script
   *
   * @remarks
   * Create the Register Node script for all the nodes intended for a specific Cluster. You will
   * then run the script on each hardware unit that is intended for that Cluster. The script creates
   * a Node in the specified Cluster. It then binds the Node to this hardware unit, and activates
   * the node hardware for use with MediaLive Anywhere.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateNodeRegistrationScriptError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createNodeRegistrationScript(
    request: Operations.CreateNodeRegistrationScriptRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateNodeRegistrationScriptResponse, Operations.CreateNodeRegistrationScriptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}/nodeRegistrationScript"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ClusterId", value: request.clusterId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodClustersNodeRegistrationScriptRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createNodeRegistrationScriptResponseSchema },
        errorFactory: Operations.CreateNodeRegistrationScriptError,
      },
      options,
    );
  }

  /**
   * Create Partner Input
   *
   * @remarks
   * Create a partner input
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePartnerInputError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPartnerInput(
    request: Operations.CreatePartnerInputRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePartnerInputResponse, Operations.CreatePartnerInputError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/inputs/{InputId}/partners"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputId", value: request.inputId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodInputsPartnersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPartnerInputResponseSchema },
        errorFactory: Operations.CreatePartnerInputError,
      },
      options,
    );
  }

  /**
   * Describe Input Device Thumbnail
   *
   * @remarks
   * Get the latest thumbnail data for the input device.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeInputDeviceThumbnailError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInputDeviceThumbnail(
    request: Operations.DescribeInputDeviceThumbnailRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeInputDeviceThumbnailResponse, Operations.DescribeInputDeviceThumbnailError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/inputDevices/{InputDeviceId}/thumbnailData"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputDeviceId", value: request.inputDeviceId, schema: s.string() }],
        query: [],
        headers: [{ name: "accept", value: request.accept, schema: acceptSchema }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeInputDeviceThumbnailResponseSchema },
        errorFactory: Operations.DescribeInputDeviceThumbnailError,
      },
      options,
    );
  }

  /**
   * Describe Thumbnails
   *
   * @remarks
   * Describe the latest thumbnails data.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeThumbnailsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeThumbnails(
    request: Operations.DescribeThumbnailsRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeThumbnailsResponse, Operations.DescribeThumbnailsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}/thumbnails"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [
          { name: "pipelineId", value: request.pipelineId, schema: s.string() },
          { name: "thumbnailType", value: request.thumbnailType, schema: s.string() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeThumbnailsResponseSchema },
        errorFactory: Operations.DescribeThumbnailsError,
      },
      options,
    );
  }

  /**
   * Purchase Offering
   *
   * @remarks
   * Purchase an offering and create a reservation.
   *
   * @returns Success
   *
   * @throws {@link Operations.PurchaseOfferingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  purchaseOffering(
    request: Operations.PurchaseOfferingRequest,
    options?: RequestOptions,
  ): ApiPromise<PurchaseOfferingResponse, Operations.PurchaseOfferingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/offerings/{OfferingId}/purchase"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OfferingId", value: request.offeringId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodOfferingsPurchaseRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: purchaseOfferingResponseSchema },
        errorFactory: Operations.PurchaseOfferingError,
      },
      options,
    );
  }

  /**
   * Reboot Input Device
   *
   * @remarks
   * Send a reboot command to the specified input device. The device will begin rebooting within a
   * few seconds of sending the command. When the reboot is complete, the device’s connection status
   * will change to connected.
   *
   * @returns Success
   *
   * @throws {@link Operations.RebootInputDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rebootInputDevice(
    request: Operations.RebootInputDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.RebootInputDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/inputDevices/{InputDeviceId}/reboot"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputDeviceId", value: request.inputDeviceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodInputDevicesRebootRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.RebootInputDeviceError,
      },
      options,
    );
  }

  /**
   * Reject Input Device Transfer
   *
   * @remarks
   * Reject the transfer of the specified input device to your AWS account.
   *
   * @returns Success
   *
   * @throws {@link Operations.RejectInputDeviceTransferError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rejectInputDeviceTransfer(
    request: Operations.RejectInputDeviceTransferRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.RejectInputDeviceTransferError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/inputDevices/{InputDeviceId}/reject"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputDeviceId", value: request.inputDeviceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.RejectInputDeviceTransferError,
      },
      options,
    );
  }

  /**
   * Restart Channel Pipelines
   *
   * @remarks
   * Restart pipelines in one channel that is currently running.
   *
   * @returns Success
   *
   * @throws {@link Operations.RestartChannelPipelinesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  restartChannelPipelines(
    request: Operations.RestartChannelPipelinesRequest,
    options?: RequestOptions,
  ): ApiPromise<RestartChannelPipelinesResponse, Operations.RestartChannelPipelinesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}/restartChannelPipelines"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodChannelsRestartChannelPipelinesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: restartChannelPipelinesResponseSchema },
        errorFactory: Operations.RestartChannelPipelinesError,
      },
      options,
    );
  }

  /**
   * Start Delete Monitor Deployment
   *
   * @remarks
   * Initiates a deployment to delete the monitor of the specified signal map.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartDeleteMonitorDeploymentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDeleteMonitorDeployment(
    request: Operations.StartDeleteMonitorDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<StartDeleteMonitorDeploymentResponse, Operations.StartDeleteMonitorDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/signal-maps/{Identifier}/monitor-deployment"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startDeleteMonitorDeploymentResponseSchema },
        errorFactory: Operations.StartDeleteMonitorDeploymentError,
      },
      options,
    );
  }

  /**
   * Start Input Device Maintenance Window
   *
   * @remarks
   * Start a maintenance window for the specified input device. Starting a maintenance window will
   * give the device up to two hours to install software. If the device was streaming prior to the
   * maintenance, it will resume streaming when the software is fully installed. Devices
   * automatically install updates while they are powered on and their MediaLive channels are
   * stopped. A maintenance window allows you to update a device without having to stop MediaLive
   * channels that use the device. The device must remain powered on and connected to the internet
   * for the duration of the maintenance.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartInputDeviceMaintenanceWindowError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startInputDeviceMaintenanceWindow(
    request: Operations.StartInputDeviceMaintenanceWindowRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StartInputDeviceMaintenanceWindowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/prod/inputDevices/{InputDeviceId}/startInputDeviceMaintenanceWindow",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputDeviceId", value: request.inputDeviceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StartInputDeviceMaintenanceWindowError,
      },
      options,
    );
  }

  /**
   * Start Monitor Deployment
   *
   * @remarks
   * Initiates a deployment to deploy the latest monitor of the specified signal map.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartMonitorDeploymentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startMonitorDeployment(
    request: Operations.StartMonitorDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<StartMonitorDeploymentResponse, Operations.StartMonitorDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/signal-maps/{Identifier}/monitor-deployment"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodSignalMapsMonitorDeploymentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startMonitorDeploymentResponseSchema },
        errorFactory: Operations.StartMonitorDeploymentError,
      },
      options,
    );
  }

  /**
   * Transfer Input Device
   *
   * @remarks
   * Start an input device transfer to another AWS account. After you make the request, the other
   * account must accept or reject the transfer.
   *
   * @returns Success
   *
   * @throws {@link Operations.TransferInputDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  transferInputDevice(
    request: Operations.TransferInputDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.TransferInputDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/inputDevices/{InputDeviceId}/transfer"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputDeviceId", value: request.inputDeviceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodInputDevicesTransferRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.TransferInputDeviceError,
      },
      options,
    );
  }

  /**
   * Update Channel Class
   *
   * @remarks
   * Changes the class of the channel.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateChannelClassError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateChannelClass(
    request: Operations.UpdateChannelClassRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateChannelClassResponse, Operations.UpdateChannelClassError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}/channelClass"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodChannelsChannelClassRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateChannelClassResponseSchema },
        errorFactory: Operations.UpdateChannelClassError,
      },
      options,
    );
  }

  /**
   * Update Node State
   *
   * @remarks
   * Update the state of a node.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateNodeStateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateNodeState(
    request: Operations.UpdateNodeStateRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateNodeStateResponse, Operations.UpdateNodeStateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}/nodes/{NodeId}/state"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ClusterId", value: request.clusterId, schema: s.string() },
          { name: "NodeId", value: request.nodeId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodClustersNodesStateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateNodeStateResponseSchema },
        errorFactory: Operations.UpdateNodeStateError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AcceptInputDeviceTransferRequest = {
    /** The unique ID of the input device to accept. For example, hd-123456789abcdef. */
    inputDeviceId: string;
  };

  export class AcceptInputDeviceTransferError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptInputDeviceTransferError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type CancelInputDeviceTransferRequest = {
    /** The unique ID of the input device to cancel. For example, hd-123456789abcdef. */
    inputDeviceId: string;
  };

  export class CancelInputDeviceTransferError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelInputDeviceTransferError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type CreateNodeRegistrationScriptRequest = {
    /** The ID of the cluster */
    clusterId: string;
    body?: ProdClustersNodeRegistrationScriptRequest;
  };

  export class CreateNodeRegistrationScriptError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateNodeRegistrationScriptError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type CreatePartnerInputRequest = {
    /** Unique ID of the input. */
    inputId: string;
    body?: ProdInputsPartnersRequest;
  };

  export class CreatePartnerInputError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePartnerInputError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type DescribeInputDeviceThumbnailRequest = {
    /** The unique ID of this input device. For example, hd-123456789abcdef. */
    inputDeviceId: string;
    /** The HTTP Accept header. Indicates the requested type for the thumbnail. */
    accept: Accept;
  };

  export class DescribeInputDeviceThumbnailError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInputDeviceThumbnailError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type DescribeThumbnailsRequest = {
    /** Unique ID of the channel */
    channelId: string;
    /** Pipeline ID ("0" or "1") */
    pipelineId: string;
    /** thumbnail type */
    thumbnailType: string;
  };

  export class DescribeThumbnailsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeThumbnailsError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type PurchaseOfferingRequest = {
    /** Offering to purchase, e.g. '87654321' */
    offeringId: string;
    body?: ProdOfferingsPurchaseRequest;
  };

  export class PurchaseOfferingError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PurchaseOfferingError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type RebootInputDeviceRequest = {
    /** The unique ID of the input device to reboot. For example, hd-123456789abcdef. */
    inputDeviceId: string;
    body?: ProdInputDevicesRebootRequest;
  };

  export class RebootInputDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RebootInputDeviceError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type RejectInputDeviceTransferRequest = {
    /** The unique ID of the input device to reject. For example, hd-123456789abcdef. */
    inputDeviceId: string;
  };

  export class RejectInputDeviceTransferError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RejectInputDeviceTransferError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type RestartChannelPipelinesRequest = {
    /** ID of channel */
    channelId: string;
    body?: ProdChannelsRestartChannelPipelinesRequest;
  };

  export class RestartChannelPipelinesError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestartChannelPipelinesError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type StartDeleteMonitorDeploymentRequest = {
    /** A signal map's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class StartDeleteMonitorDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDeleteMonitorDeploymentError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type StartInputDeviceMaintenanceWindowRequest = {
    /**
     * The unique ID of the input device to start a maintenance window for. For example,
     * hd-123456789abcdef.
     */
    inputDeviceId: string;
  };

  export class StartInputDeviceMaintenanceWindowError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartInputDeviceMaintenanceWindowError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type StartMonitorDeploymentRequest = {
    /** A signal map's identifier. Can be either be its id or current name. */
    identifier: string;
    body?: ProdSignalMapsMonitorDeploymentRequest;
  };

  export class StartMonitorDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartMonitorDeploymentError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type TransferInputDeviceRequest = {
    /** The unique ID of this input device. For example, hd-123456789abcdef. */
    inputDeviceId: string;
    body?: ProdInputDevicesTransferRequest;
  };

  export class TransferInputDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TransferInputDeviceError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type UpdateChannelClassRequest = {
    /** Channel Id of the channel whose class should be updated. */
    channelId: string;
    body?: ProdChannelsChannelClassRequest;
  };

  export class UpdateChannelClassError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateChannelClassError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type UpdateNodeStateRequest = {
    /** The ID of the cluster */
    clusterId: string;
    /** The ID of the node. */
    nodeId: string;
    body?: ProdClustersNodesStateRequest;
  };

  export class UpdateNodeStateError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNodeStateError> = [
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 504,
        kind: "gatewayTimeoutException",
        decode: { kind: "json", schema: gatewayTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }
}
