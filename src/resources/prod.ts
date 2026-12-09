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
import { batchDeleteResponseSchema, type BatchDeleteResponse } from "../models/batch-delete-response.js";
import { batchStartResponseSchema, type BatchStartResponse } from "../models/batch-start-response.js";
import { batchStopResponseSchema, type BatchStopResponse } from "../models/batch-stop-response.js";
import {
  batchUpdateScheduleResponseSchema,
  type BatchUpdateScheduleResponse,
} from "../models/batch-update-schedule-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createChannelResponseSchema,
  type CreateChannelResponse,
} from "../models/create-channel-response.js";
import {
  createCloudWatchAlarmTemplateGroupResponseSchema,
  type CreateCloudWatchAlarmTemplateGroupResponse,
} from "../models/create-cloud-watch-alarm-template-group-response.js";
import {
  createCloudWatchAlarmTemplateResponseSchema,
  type CreateCloudWatchAlarmTemplateResponse,
} from "../models/create-cloud-watch-alarm-template-response.js";
import {
  createClusterResponseSchema,
  type CreateClusterResponse,
} from "../models/create-cluster-response.js";
import {
  createEventBridgeRuleTemplateGroupResponseSchema,
  type CreateEventBridgeRuleTemplateGroupResponse,
} from "../models/create-event-bridge-rule-template-group-response.js";
import {
  createEventBridgeRuleTemplateResponseSchema,
  type CreateEventBridgeRuleTemplateResponse,
} from "../models/create-event-bridge-rule-template-response.js";
import { createInputResponseSchema, type CreateInputResponse } from "../models/create-input-response.js";
import {
  createInputSecurityGroupResponseSchema,
  type CreateInputSecurityGroupResponse,
} from "../models/create-input-security-group-response.js";
import {
  createMultiplexProgramResponseSchema,
  type CreateMultiplexProgramResponse,
} from "../models/create-multiplex-program-response.js";
import {
  createMultiplexResponseSchema,
  type CreateMultiplexResponse,
} from "../models/create-multiplex-response.js";
import {
  createNetworkResponseSchema,
  type CreateNetworkResponse,
} from "../models/create-network-response.js";
import {
  createPartnerInputResponseSchema,
  type CreatePartnerInputResponse,
} from "../models/create-partner-input-response.js";
import {
  createSdiSourceResponseSchema,
  type CreateSdiSourceResponse,
} from "../models/create-sdi-source-response.js";
import {
  createSignalMapResponseSchema,
  type CreateSignalMapResponse,
} from "../models/create-signal-map-response.js";
import {
  deleteChannelResponseSchema,
  type DeleteChannelResponse,
} from "../models/delete-channel-response.js";
import {
  deleteClusterResponseSchema,
  type DeleteClusterResponse,
} from "../models/delete-cluster-response.js";
import {
  deleteMultiplexProgramResponseSchema,
  type DeleteMultiplexProgramResponse,
} from "../models/delete-multiplex-program-response.js";
import {
  deleteMultiplexResponseSchema,
  type DeleteMultiplexResponse,
} from "../models/delete-multiplex-response.js";
import {
  deleteNetworkResponseSchema,
  type DeleteNetworkResponse,
} from "../models/delete-network-response.js";
import {
  deleteReservationResponseSchema,
  type DeleteReservationResponse,
} from "../models/delete-reservation-response.js";
import {
  deleteSdiSourceResponseSchema,
  type DeleteSdiSourceResponse,
} from "../models/delete-sdi-source-response.js";
import {
  describeAccountConfigurationResponseSchema,
  type DescribeAccountConfigurationResponse,
} from "../models/describe-account-configuration-response.js";
import {
  describeChannelResponseSchema,
  type DescribeChannelResponse,
} from "../models/describe-channel-response.js";
import {
  describeClusterResponseSchema,
  type DescribeClusterResponse,
} from "../models/describe-cluster-response.js";
import {
  describeInputDeviceResponseSchema,
  type DescribeInputDeviceResponse,
} from "../models/describe-input-device-response.js";
import {
  describeInputDeviceThumbnailResponseSchema,
  type DescribeInputDeviceThumbnailResponse,
} from "../models/describe-input-device-thumbnail-response.js";
import {
  describeInputResponseSchema,
  type DescribeInputResponse,
} from "../models/describe-input-response.js";
import {
  describeInputSecurityGroupResponseSchema,
  type DescribeInputSecurityGroupResponse,
} from "../models/describe-input-security-group-response.js";
import {
  describeMultiplexProgramResponseSchema,
  type DescribeMultiplexProgramResponse,
} from "../models/describe-multiplex-program-response.js";
import {
  describeMultiplexResponseSchema,
  type DescribeMultiplexResponse,
} from "../models/describe-multiplex-response.js";
import {
  describeNetworkResponseSchema,
  type DescribeNetworkResponse,
} from "../models/describe-network-response.js";
import {
  describeOfferingResponseSchema,
  type DescribeOfferingResponse,
} from "../models/describe-offering-response.js";
import {
  describeReservationResponseSchema,
  type DescribeReservationResponse,
} from "../models/describe-reservation-response.js";
import {
  describeScheduleResponseSchema,
  type DescribeScheduleResponse,
} from "../models/describe-schedule-response.js";
import {
  describeSdiSourceResponseSchema,
  type DescribeSdiSourceResponse,
} from "../models/describe-sdi-source-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  gatewayTimeoutExceptionSchema,
  type GatewayTimeoutException,
} from "../models/gateway-timeout-exception.js";
import {
  getCloudWatchAlarmTemplateGroupResponseSchema,
  type GetCloudWatchAlarmTemplateGroupResponse,
} from "../models/get-cloud-watch-alarm-template-group-response.js";
import {
  getCloudWatchAlarmTemplateResponseSchema,
  type GetCloudWatchAlarmTemplateResponse,
} from "../models/get-cloud-watch-alarm-template-response.js";
import {
  getEventBridgeRuleTemplateGroupResponseSchema,
  type GetEventBridgeRuleTemplateGroupResponse,
} from "../models/get-event-bridge-rule-template-group-response.js";
import {
  getEventBridgeRuleTemplateResponseSchema,
  type GetEventBridgeRuleTemplateResponse,
} from "../models/get-event-bridge-rule-template-response.js";
import { getSignalMapResponseSchema, type GetSignalMapResponse } from "../models/get-signal-map-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listChannelsResponseSchema, type ListChannelsResponse } from "../models/list-channels-response.js";
import {
  listCloudWatchAlarmTemplateGroupsResponseSchema,
  type ListCloudWatchAlarmTemplateGroupsResponse,
} from "../models/list-cloud-watch-alarm-template-groups-response.js";
import {
  listCloudWatchAlarmTemplatesResponseSchema,
  type ListCloudWatchAlarmTemplatesResponse,
} from "../models/list-cloud-watch-alarm-templates-response.js";
import { listClustersResponseSchema, type ListClustersResponse } from "../models/list-clusters-response.js";
import {
  listEventBridgeRuleTemplateGroupsResponseSchema,
  type ListEventBridgeRuleTemplateGroupsResponse,
} from "../models/list-event-bridge-rule-template-groups-response.js";
import {
  listEventBridgeRuleTemplatesResponseSchema,
  type ListEventBridgeRuleTemplatesResponse,
} from "../models/list-event-bridge-rule-templates-response.js";
import {
  listInputDeviceTransfersResponseSchema,
  type ListInputDeviceTransfersResponse,
} from "../models/list-input-device-transfers-response.js";
import {
  listInputDevicesResponseSchema,
  type ListInputDevicesResponse,
} from "../models/list-input-devices-response.js";
import {
  listInputSecurityGroupsResponseSchema,
  type ListInputSecurityGroupsResponse,
} from "../models/list-input-security-groups-response.js";
import { listInputsResponseSchema, type ListInputsResponse } from "../models/list-inputs-response.js";
import {
  listMultiplexProgramsResponseSchema,
  type ListMultiplexProgramsResponse,
} from "../models/list-multiplex-programs-response.js";
import {
  listMultiplexesResponseSchema,
  type ListMultiplexesResponse,
} from "../models/list-multiplexes-response.js";
import { listNetworksResponseSchema, type ListNetworksResponse } from "../models/list-networks-response.js";
import {
  listOfferingsResponseSchema,
  type ListOfferingsResponse,
} from "../models/list-offerings-response.js";
import {
  listReservationsResponseSchema,
  type ListReservationsResponse,
} from "../models/list-reservations-response.js";
import {
  listSdiSourcesResponseSchema,
  type ListSdiSourcesResponse,
} from "../models/list-sdi-sources-response.js";
import {
  listSignalMapsResponseSchema,
  type ListSignalMapsResponse,
} from "../models/list-signal-maps-response.js";
import {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "../models/list-tags-for-resource-response.js";
import { listVersionsResponseSchema, type ListVersionsResponse } from "../models/list-versions-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  prodBatchDeleteRequestSchema,
  type ProdBatchDeleteRequest,
} from "../models/prod-batch-delete-request.js";
import {
  prodBatchStartRequestSchema,
  type ProdBatchStartRequest,
} from "../models/prod-batch-start-request.js";
import { prodBatchStopRequestSchema, type ProdBatchStopRequest } from "../models/prod-batch-stop-request.js";
import {
  prodChannelsChannelClassRequestSchema,
  type ProdChannelsChannelClassRequest,
} from "../models/prod-channels-channel-class-request.js";
import {
  prodChannelsRequestUpdateChannelSchema,
  type ProdChannelsRequestUpdateChannel,
} from "../models/prod-channels-request-update-channel.js";
import { prodChannelsRequestSchema, type ProdChannelsRequest } from "../models/prod-channels-request.js";
import {
  prodChannelsScheduleRequestSchema,
  type ProdChannelsScheduleRequest,
} from "../models/prod-channels-schedule-request.js";
import {
  prodClaimDeviceRequestSchema,
  type ProdClaimDeviceRequest,
} from "../models/prod-claim-device-request.js";
import {
  prodCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroupSchema,
  type ProdCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroup,
} from "../models/prod-cloudwatch-alarm-template-groups-request-update-cloud-watch-alarm-template-group.js";
import {
  prodCloudwatchAlarmTemplateGroupsRequestSchema,
  type ProdCloudwatchAlarmTemplateGroupsRequest,
} from "../models/prod-cloudwatch-alarm-template-groups-request.js";
import {
  prodCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplateSchema,
  type ProdCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplate,
} from "../models/prod-cloudwatch-alarm-templates-request-update-cloud-watch-alarm-template.js";
import {
  prodCloudwatchAlarmTemplatesRequestSchema,
  type ProdCloudwatchAlarmTemplatesRequest,
} from "../models/prod-cloudwatch-alarm-templates-request.js";
import {
  prodClustersRequestUpdateClusterSchema,
  type ProdClustersRequestUpdateCluster,
} from "../models/prod-clusters-request-update-cluster.js";
import { prodClustersRequestSchema, type ProdClustersRequest } from "../models/prod-clusters-request.js";
import {
  prodEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroupSchema,
  type ProdEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroup,
} from "../models/prod-eventbridge-rule-template-groups-request-update-event-bridge-rule-template-group.js";
import {
  prodEventbridgeRuleTemplateGroupsRequestSchema,
  type ProdEventbridgeRuleTemplateGroupsRequest,
} from "../models/prod-eventbridge-rule-template-groups-request.js";
import {
  prodEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplateSchema,
  type ProdEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplate,
} from "../models/prod-eventbridge-rule-templates-request-update-event-bridge-rule-template.js";
import {
  prodEventbridgeRuleTemplatesRequestSchema,
  type ProdEventbridgeRuleTemplatesRequest,
} from "../models/prod-eventbridge-rule-templates-request.js";
import {
  prodInputDevicesRebootRequestSchema,
  type ProdInputDevicesRebootRequest,
} from "../models/prod-input-devices-reboot-request.js";
import {
  prodInputDevicesRequestSchema,
  type ProdInputDevicesRequest,
} from "../models/prod-input-devices-request.js";
import {
  prodInputDevicesTransferRequestSchema,
  type ProdInputDevicesTransferRequest,
} from "../models/prod-input-devices-transfer-request.js";
import {
  prodInputSecurityGroupsRequestSchema,
  type ProdInputSecurityGroupsRequest,
} from "../models/prod-input-security-groups-request.js";
import {
  prodInputsPartnersRequestSchema,
  type ProdInputsPartnersRequest,
} from "../models/prod-inputs-partners-request.js";
import {
  prodInputsRequestUpdateInputSchema,
  type ProdInputsRequestUpdateInput,
} from "../models/prod-inputs-request-update-input.js";
import { prodInputsRequestSchema, type ProdInputsRequest } from "../models/prod-inputs-request.js";
import {
  prodMultiplexesProgramsRequestUpdateMultiplexProgramSchema,
  type ProdMultiplexesProgramsRequestUpdateMultiplexProgram,
} from "../models/prod-multiplexes-programs-request-update-multiplex-program.js";
import {
  prodMultiplexesProgramsRequestSchema,
  type ProdMultiplexesProgramsRequest,
} from "../models/prod-multiplexes-programs-request.js";
import {
  prodMultiplexesRequestUpdateMultiplexSchema,
  type ProdMultiplexesRequestUpdateMultiplex,
} from "../models/prod-multiplexes-request-update-multiplex.js";
import {
  prodMultiplexesRequestSchema,
  type ProdMultiplexesRequest,
} from "../models/prod-multiplexes-request.js";
import {
  prodNetworksRequestUpdateNetworkSchema,
  type ProdNetworksRequestUpdateNetwork,
} from "../models/prod-networks-request-update-network.js";
import { prodNetworksRequestSchema, type ProdNetworksRequest } from "../models/prod-networks-request.js";
import {
  prodOfferingsPurchaseRequestSchema,
  type ProdOfferingsPurchaseRequest,
} from "../models/prod-offerings-purchase-request.js";
import {
  prodReservationsRequestSchema,
  type ProdReservationsRequest,
} from "../models/prod-reservations-request.js";
import {
  prodSdiSourcesRequestUpdateSdiSourceSchema,
  type ProdSdiSourcesRequestUpdateSdiSource,
} from "../models/prod-sdi-sources-request-update-sdi-source.js";
import {
  prodSdiSourcesRequestSchema,
  type ProdSdiSourcesRequest,
} from "../models/prod-sdi-sources-request.js";
import {
  prodSignalMapsRequestStartUpdateSignalMapSchema,
  type ProdSignalMapsRequestStartUpdateSignalMap,
} from "../models/prod-signal-maps-request-start-update-signal-map.js";
import {
  prodSignalMapsRequestSchema,
  type ProdSignalMapsRequest,
} from "../models/prod-signal-maps-request.js";
import {
  purchaseOfferingResponseSchema,
  type PurchaseOfferingResponse,
} from "../models/purchase-offering-response.js";
import { startChannelResponseSchema, type StartChannelResponse } from "../models/start-channel-response.js";
import {
  startMultiplexResponseSchema,
  type StartMultiplexResponse,
} from "../models/start-multiplex-response.js";
import {
  startUpdateSignalMapResponseSchema,
  type StartUpdateSignalMapResponse,
} from "../models/start-update-signal-map-response.js";
import { stopChannelResponseSchema, type StopChannelResponse } from "../models/stop-channel-response.js";
import {
  stopMultiplexResponseSchema,
  type StopMultiplexResponse,
} from "../models/stop-multiplex-response.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  unprocessableEntityExceptionSchema,
  type UnprocessableEntityException,
} from "../models/unprocessable-entity-exception.js";
import {
  updateAccountConfigurationResponseSchema,
  type UpdateAccountConfigurationResponse,
} from "../models/update-account-configuration-response.js";
import {
  updateChannelClassResponseSchema,
  type UpdateChannelClassResponse,
} from "../models/update-channel-class-response.js";
import {
  updateChannelResponseSchema,
  type UpdateChannelResponse,
} from "../models/update-channel-response.js";
import {
  updateCloudWatchAlarmTemplateGroupResponseSchema,
  type UpdateCloudWatchAlarmTemplateGroupResponse,
} from "../models/update-cloud-watch-alarm-template-group-response.js";
import {
  updateCloudWatchAlarmTemplateResponseSchema,
  type UpdateCloudWatchAlarmTemplateResponse,
} from "../models/update-cloud-watch-alarm-template-response.js";
import {
  updateClusterResponseSchema,
  type UpdateClusterResponse,
} from "../models/update-cluster-response.js";
import {
  updateEventBridgeRuleTemplateGroupResponseSchema,
  type UpdateEventBridgeRuleTemplateGroupResponse,
} from "../models/update-event-bridge-rule-template-group-response.js";
import {
  updateEventBridgeRuleTemplateResponseSchema,
  type UpdateEventBridgeRuleTemplateResponse,
} from "../models/update-event-bridge-rule-template-response.js";
import {
  updateInputDeviceResponseSchema,
  type UpdateInputDeviceResponse,
} from "../models/update-input-device-response.js";
import { updateInputResponseSchema, type UpdateInputResponse } from "../models/update-input-response.js";
import {
  updateInputSecurityGroupResponseSchema,
  type UpdateInputSecurityGroupResponse,
} from "../models/update-input-security-group-response.js";
import {
  updateMultiplexProgramResponseSchema,
  type UpdateMultiplexProgramResponse,
} from "../models/update-multiplex-program-response.js";
import {
  updateMultiplexResponseSchema,
  type UpdateMultiplexResponse,
} from "../models/update-multiplex-response.js";
import {
  updateNetworkResponseSchema,
  type UpdateNetworkResponse,
} from "../models/update-network-response.js";
import {
  updateReservationResponseSchema,
  type UpdateReservationResponse,
} from "../models/update-reservation-response.js";
import {
  updateSdiSourceResponseSchema,
  type UpdateSdiSourceResponse,
} from "../models/update-sdi-source-response.js";
import type { Servers } from "../servers.js";

export class Prod {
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
   * @throws {@link Prod.AcceptInputDeviceTransfer2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptInputDeviceTransfer2(
    request: Prod.AcceptInputDeviceTransfer2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Prod.AcceptInputDeviceTransfer2Error> {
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
        errorFactory: Prod.AcceptInputDeviceTransfer2Error,
      },
      options,
    );
  }

  /**
   * Batch Delete
   *
   * @remarks
   * Starts delete of resources.
   *
   * @returns Success
   *
   * @throws {@link Prod.BatchDeleteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDelete(
    request: Prod.BatchDeleteRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchDeleteResponse, Prod.BatchDeleteError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/batch/delete"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodBatchDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteResponseSchema },
        errorFactory: Prod.BatchDeleteError,
      },
      options,
    );
  }

  /**
   * Batch Start
   *
   * @remarks
   * Starts existing resources
   *
   * @returns Success
   *
   * @throws {@link Prod.BatchStartError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchStart(
    request: Prod.BatchStartRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchStartResponse, Prod.BatchStartError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/batch/start"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodBatchStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchStartResponseSchema },
        errorFactory: Prod.BatchStartError,
      },
      options,
    );
  }

  /**
   * Batch Stop
   *
   * @remarks
   * Stops running resources
   *
   * @returns Success
   *
   * @throws {@link Prod.BatchStopError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchStop(
    request: Prod.BatchStopRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchStopResponse, Prod.BatchStopError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/batch/stop"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodBatchStopRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchStopResponseSchema },
        errorFactory: Prod.BatchStopError,
      },
      options,
    );
  }

  /**
   * Batch Update Schedule
   *
   * @remarks
   * Update a channel schedule
   *
   * @returns Success
   *
   * @throws {@link Prod.BatchUpdateScheduleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchUpdateSchedule(
    request: Prod.BatchUpdateScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchUpdateScheduleResponse, Prod.BatchUpdateScheduleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}/schedule"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodChannelsScheduleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchUpdateScheduleResponseSchema },
        errorFactory: Prod.BatchUpdateScheduleError,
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
   * @throws {@link Prod.CancelInputDeviceTransfer2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelInputDeviceTransfer2(
    request: Prod.CancelInputDeviceTransfer2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Prod.CancelInputDeviceTransfer2Error> {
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
        errorFactory: Prod.CancelInputDeviceTransfer2Error,
      },
      options,
    );
  }

  /**
   * Claim Device
   *
   * @remarks
   * Send a request to claim an AWS Elemental device that you have purchased from a third-party
   * vendor. After the request succeeds, you will own the device.
   *
   * @returns Success
   *
   * @throws {@link Prod.ClaimDeviceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  claimDevice(
    request: Prod.ClaimDeviceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Prod.ClaimDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/claimDevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodClaimDeviceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Prod.ClaimDeviceError,
      },
      options,
    );
  }

  /**
   * Create Channel
   *
   * @remarks
   * Creates a new channel
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateChannelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createChannel(
    request: Prod.CreateChannelRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateChannelResponse, Prod.CreateChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/channels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodChannelsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createChannelResponseSchema },
        errorFactory: Prod.CreateChannelError,
      },
      options,
    );
  }

  /**
   * Create Cloud Watch Alarm Template
   *
   * @remarks
   * Creates a cloudwatch alarm template to dynamically generate cloudwatch metric alarms on
   * targeted resource types.
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateCloudWatchAlarmTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCloudWatchAlarmTemplate(
    request: Prod.CreateCloudWatchAlarmTemplateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCloudWatchAlarmTemplateResponse, Prod.CreateCloudWatchAlarmTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/cloudwatch-alarm-templates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodCloudwatchAlarmTemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCloudWatchAlarmTemplateResponseSchema },
        errorFactory: Prod.CreateCloudWatchAlarmTemplateError,
      },
      options,
    );
  }

  /**
   * Create Cloud Watch Alarm Template Group
   *
   * @remarks
   * Creates a cloudwatch alarm template group to group your cloudwatch alarm templates and to
   * attach to signal maps for dynamically creating alarms.
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateCloudWatchAlarmTemplateGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCloudWatchAlarmTemplateGroup(
    request: Prod.CreateCloudWatchAlarmTemplateGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCloudWatchAlarmTemplateGroupResponse, Prod.CreateCloudWatchAlarmTemplateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/cloudwatch-alarm-template-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodCloudwatchAlarmTemplateGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCloudWatchAlarmTemplateGroupResponseSchema },
        errorFactory: Prod.CreateCloudWatchAlarmTemplateGroupError,
      },
      options,
    );
  }

  /**
   * Create Cluster
   *
   * @remarks
   * Create a new Cluster.
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateClusterError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCluster(
    request: Prod.CreateClusterRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateClusterResponse, Prod.CreateClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/clusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodClustersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createClusterResponseSchema },
        errorFactory: Prod.CreateClusterError,
      },
      options,
    );
  }

  /**
   * Create Event Bridge Rule Template
   *
   * @remarks
   * Creates an eventbridge rule template to monitor events and send notifications to your targeted
   * resources.
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateEventBridgeRuleTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEventBridgeRuleTemplate(
    request: Prod.CreateEventBridgeRuleTemplateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateEventBridgeRuleTemplateResponse, Prod.CreateEventBridgeRuleTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/eventbridge-rule-templates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodEventbridgeRuleTemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEventBridgeRuleTemplateResponseSchema },
        errorFactory: Prod.CreateEventBridgeRuleTemplateError,
      },
      options,
    );
  }

  /**
   * Create Event Bridge Rule Template Group
   *
   * @remarks
   * Creates an eventbridge rule template group to group your eventbridge rule templates and to
   * attach to signal maps for dynamically creating notification rules.
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateEventBridgeRuleTemplateGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEventBridgeRuleTemplateGroup(
    request: Prod.CreateEventBridgeRuleTemplateGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateEventBridgeRuleTemplateGroupResponse, Prod.CreateEventBridgeRuleTemplateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/eventbridge-rule-template-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodEventbridgeRuleTemplateGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEventBridgeRuleTemplateGroupResponseSchema },
        errorFactory: Prod.CreateEventBridgeRuleTemplateGroupError,
      },
      options,
    );
  }

  /**
   * Create Input
   *
   * @remarks
   * Create an input
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateInputError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInput(
    request: Prod.CreateInputRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateInputResponse, Prod.CreateInputError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/inputs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodInputsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createInputResponseSchema },
        errorFactory: Prod.CreateInputError,
      },
      options,
    );
  }

  /**
   * Create Input Security Group
   *
   * @remarks
   * Creates a Input Security Group
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateInputSecurityGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInputSecurityGroup(
    request: Prod.CreateInputSecurityGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateInputSecurityGroupResponse, Prod.CreateInputSecurityGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/inputSecurityGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodInputSecurityGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createInputSecurityGroupResponseSchema },
        errorFactory: Prod.CreateInputSecurityGroupError,
      },
      options,
    );
  }

  /**
   * Create Multiplex
   *
   * @remarks
   * Create a new multiplex.
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateMultiplexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMultiplex(
    request: Prod.CreateMultiplexRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateMultiplexResponse, Prod.CreateMultiplexError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/multiplexes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodMultiplexesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMultiplexResponseSchema },
        errorFactory: Prod.CreateMultiplexError,
      },
      options,
    );
  }

  /**
   * Create Multiplex Program
   *
   * @remarks
   * Create a new program in the multiplex.
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateMultiplexProgramError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMultiplexProgram(
    request: Prod.CreateMultiplexProgramRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateMultiplexProgramResponse, Prod.CreateMultiplexProgramError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}/programs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MultiplexId", value: request.multiplexId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodMultiplexesProgramsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMultiplexProgramResponseSchema },
        errorFactory: Prod.CreateMultiplexProgramError,
      },
      options,
    );
  }

  /**
   * Create Network
   *
   * @remarks
   * Create as many Networks as you need. You will associate one or more Clusters with each
   * Network.Each Network provides MediaLive Anywhere with required information about the network in
   * your organization that you are using for video encoding using MediaLive.
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateNetworkError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createNetwork(
    request: Prod.CreateNetworkRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateNetworkResponse, Prod.CreateNetworkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/networks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodNetworksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createNetworkResponseSchema },
        errorFactory: Prod.CreateNetworkError,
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
   * @throws {@link Prod.CreatePartnerInput2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPartnerInput2(
    request: Prod.CreatePartnerInput2Request,
    options?: RequestOptions,
  ): ApiPromise<CreatePartnerInputResponse, Prod.CreatePartnerInput2Error> {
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
        errorFactory: Prod.CreatePartnerInput2Error,
      },
      options,
    );
  }

  /**
   * Create Sdi Source
   *
   * @remarks
   * Create an SdiSource for each video source that uses the SDI protocol. You will reference the
   * SdiSource when you create an SDI input in MediaLive. You will also reference it in an
   * SdiSourceMapping, in order to create a connection between the logical SdiSource and the
   * physical SDI card and port that the physical SDI source uses.
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateSdiSourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSdiSource(
    request: Prod.CreateSdiSourceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSdiSourceResponse, Prod.CreateSdiSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/sdiSources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodSdiSourcesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSdiSourceResponseSchema },
        errorFactory: Prod.CreateSdiSourceError,
      },
      options,
    );
  }

  /**
   * Create Signal Map
   *
   * @remarks
   * Initiates the creation of a new signal map. Will discover a new mediaResourceMap based on the
   * provided discoveryEntryPointArn.
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateSignalMapError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSignalMap(
    request: Prod.CreateSignalMapRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSignalMapResponse, Prod.CreateSignalMapError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/signal-maps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodSignalMapsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSignalMapResponseSchema },
        errorFactory: Prod.CreateSignalMapError,
      },
      options,
    );
  }

  /**
   * Create Tags
   *
   * @remarks
   * Create tags for a resource
   *
   * @returns Success
   *
   * @throws {@link Prod.CreateTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTags(
    request: Prod.CreateTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Prod.CreateTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listTagsForResourceResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Prod.CreateTagsError,
      },
      options,
    );
  }

  /**
   * Delete Channel
   *
   * @remarks
   * Starts deletion of channel. The associated outputs are also deleted.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteChannelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteChannel(
    request: Prod.DeleteChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteChannelResponse, Prod.DeleteChannelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteChannelResponseSchema },
        errorFactory: Prod.DeleteChannelError,
      },
      options,
    );
  }

  /**
   * Delete Cloud Watch Alarm Template
   *
   * @remarks
   * Deletes a cloudwatch alarm template.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteCloudWatchAlarmTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCloudWatchAlarmTemplate(
    request: Prod.DeleteCloudWatchAlarmTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Prod.DeleteCloudWatchAlarmTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/cloudwatch-alarm-templates/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Prod.DeleteCloudWatchAlarmTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Cloud Watch Alarm Template Group
   *
   * @remarks
   * Deletes a cloudwatch alarm template group. You must detach this group from all signal maps and
   * ensure its existing templates are moved to another group or deleted.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteCloudWatchAlarmTemplateGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCloudWatchAlarmTemplateGroup(
    request: Prod.DeleteCloudWatchAlarmTemplateGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Prod.DeleteCloudWatchAlarmTemplateGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/cloudwatch-alarm-template-groups/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Prod.DeleteCloudWatchAlarmTemplateGroupError,
      },
      options,
    );
  }

  /**
   * Delete Cluster
   *
   * @remarks
   * Delete a Cluster. The Cluster must be idle.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteClusterError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCluster(
    request: Prod.DeleteClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteClusterResponse, Prod.DeleteClusterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ClusterId", value: request.clusterId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteClusterResponseSchema },
        errorFactory: Prod.DeleteClusterError,
      },
      options,
    );
  }

  /**
   * Delete Event Bridge Rule Template
   *
   * @remarks
   * Deletes an eventbridge rule template.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteEventBridgeRuleTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEventBridgeRuleTemplate(
    request: Prod.DeleteEventBridgeRuleTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Prod.DeleteEventBridgeRuleTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/eventbridge-rule-templates/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Prod.DeleteEventBridgeRuleTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Event Bridge Rule Template Group
   *
   * @remarks
   * Deletes an eventbridge rule template group. You must detach this group from all signal maps and
   * ensure its existing templates are moved to another group or deleted.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteEventBridgeRuleTemplateGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEventBridgeRuleTemplateGroup(
    request: Prod.DeleteEventBridgeRuleTemplateGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Prod.DeleteEventBridgeRuleTemplateGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/eventbridge-rule-template-groups/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Prod.DeleteEventBridgeRuleTemplateGroupError,
      },
      options,
    );
  }

  /**
   * Delete Input
   *
   * @remarks
   * Deletes the input end point
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteInputError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInput(
    request: Prod.DeleteInputRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Prod.DeleteInputError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/inputs/{InputId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputId", value: request.inputId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Prod.DeleteInputError,
      },
      options,
    );
  }

  /**
   * Delete Input Security Group
   *
   * @remarks
   * Deletes an Input Security Group
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteInputSecurityGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInputSecurityGroup(
    request: Prod.DeleteInputSecurityGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Prod.DeleteInputSecurityGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/inputSecurityGroups/{InputSecurityGroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InputSecurityGroupId", value: request.inputSecurityGroupId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Prod.DeleteInputSecurityGroupError,
      },
      options,
    );
  }

  /**
   * Delete Multiplex
   *
   * @remarks
   * Delete a multiplex. The multiplex must be idle.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteMultiplexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMultiplex(
    request: Prod.DeleteMultiplexRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteMultiplexResponse, Prod.DeleteMultiplexError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MultiplexId", value: request.multiplexId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteMultiplexResponseSchema },
        errorFactory: Prod.DeleteMultiplexError,
      },
      options,
    );
  }

  /**
   * Delete Multiplex Program
   *
   * @remarks
   * Delete a program from a multiplex.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteMultiplexProgramError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMultiplexProgram(
    request: Prod.DeleteMultiplexProgramRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteMultiplexProgramResponse, Prod.DeleteMultiplexProgramError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}/programs/{ProgramName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "MultiplexId", value: request.multiplexId, schema: s.string() },
          { name: "ProgramName", value: request.programName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteMultiplexProgramResponseSchema },
        errorFactory: Prod.DeleteMultiplexProgramError,
      },
      options,
    );
  }

  /**
   * Delete Network
   *
   * @remarks
   * Delete a Network. The Network must have no resources associated with it.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteNetworkError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteNetwork(
    request: Prod.DeleteNetworkRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteNetworkResponse, Prod.DeleteNetworkError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/networks/{NetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "NetworkId", value: request.networkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteNetworkResponseSchema },
        errorFactory: Prod.DeleteNetworkError,
      },
      options,
    );
  }

  /**
   * Delete Reservation
   *
   * @remarks
   * Delete an expired reservation.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteReservationError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteReservation(
    request: Prod.DeleteReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteReservationResponse, Prod.DeleteReservationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/reservations/{ReservationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ReservationId", value: request.reservationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteReservationResponseSchema },
        errorFactory: Prod.DeleteReservationError,
      },
      options,
    );
  }

  /**
   * Delete Schedule
   *
   * @remarks
   * Delete all schedule actions on a channel.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteScheduleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSchedule(
    request: Prod.DeleteScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Prod.DeleteScheduleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}/schedule"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Prod.DeleteScheduleError,
      },
      options,
    );
  }

  /**
   * Delete Sdi Source
   *
   * @remarks
   * Delete an SdiSource. The SdiSource must not be part of any SidSourceMapping and must not be
   * attached to any input.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteSdiSourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSdiSource(
    request: Prod.DeleteSdiSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteSdiSourceResponse, Prod.DeleteSdiSourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/sdiSources/{SdiSourceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SdiSourceId", value: request.sdiSourceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteSdiSourceResponseSchema },
        errorFactory: Prod.DeleteSdiSourceError,
      },
      options,
    );
  }

  /**
   * Delete Signal Map
   *
   * @remarks
   * Deletes the specified signal map.
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteSignalMapError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSignalMap(
    request: Prod.DeleteSignalMapRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Prod.DeleteSignalMapError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/signal-maps/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Prod.DeleteSignalMapError,
      },
      options,
    );
  }

  /**
   * Delete Tags
   *
   * @remarks
   * Removes tags for a resource
   *
   * @returns Success
   *
   * @throws {@link Prod.DeleteTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTags(
    request: Prod.DeleteTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Prod.DeleteTagsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Prod.DeleteTagsError,
      },
      options,
    );
  }

  /**
   * Describe Account Configuration
   *
   * @remarks
   * Describe account configuration
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeAccountConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAccountConfiguration(
    options?: RequestOptions,
  ): ApiPromise<DescribeAccountConfigurationResponse, Prod.DescribeAccountConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/accountConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAccountConfigurationResponseSchema },
        errorFactory: Prod.DescribeAccountConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Channel
   *
   * @remarks
   * Gets details about a channel
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeChannelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeChannel(
    request: Prod.DescribeChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeChannelResponse, Prod.DescribeChannelError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeChannelResponseSchema },
        errorFactory: Prod.DescribeChannelError,
      },
      options,
    );
  }

  /**
   * Describe Cluster
   *
   * @remarks
   * Get details about a Cluster.
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeClusterError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCluster(
    request: Prod.DescribeClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeClusterResponse, Prod.DescribeClusterError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ClusterId", value: request.clusterId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeClusterResponseSchema },
        errorFactory: Prod.DescribeClusterError,
      },
      options,
    );
  }

  /**
   * Describe Input
   *
   * @remarks
   * Produces details about an input
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeInputError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInput(
    request: Prod.DescribeInputRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeInputResponse, Prod.DescribeInputError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/inputs/{InputId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputId", value: request.inputId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeInputResponseSchema },
        errorFactory: Prod.DescribeInputError,
      },
      options,
    );
  }

  /**
   * Describe Input Device
   *
   * @remarks
   * Gets the details for the input device
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeInputDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInputDevice(
    request: Prod.DescribeInputDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeInputDeviceResponse, Prod.DescribeInputDeviceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/inputDevices/{InputDeviceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputDeviceId", value: request.inputDeviceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeInputDeviceResponseSchema },
        errorFactory: Prod.DescribeInputDeviceError,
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
   * @throws {@link Prod.DescribeInputDeviceThumbnail2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInputDeviceThumbnail2(
    request: Prod.DescribeInputDeviceThumbnail2Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeInputDeviceThumbnailResponse, Prod.DescribeInputDeviceThumbnail2Error> {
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
        errorFactory: Prod.DescribeInputDeviceThumbnail2Error,
      },
      options,
    );
  }

  /**
   * Describe Input Security Group
   *
   * @remarks
   * Produces a summary of an Input Security Group
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeInputSecurityGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInputSecurityGroup(
    request: Prod.DescribeInputSecurityGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeInputSecurityGroupResponse, Prod.DescribeInputSecurityGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/inputSecurityGroups/{InputSecurityGroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InputSecurityGroupId", value: request.inputSecurityGroupId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeInputSecurityGroupResponseSchema },
        errorFactory: Prod.DescribeInputSecurityGroupError,
      },
      options,
    );
  }

  /**
   * Describe Multiplex
   *
   * @remarks
   * Gets details about a multiplex.
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeMultiplexError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeMultiplex(
    request: Prod.DescribeMultiplexRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeMultiplexResponse, Prod.DescribeMultiplexError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MultiplexId", value: request.multiplexId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeMultiplexResponseSchema },
        errorFactory: Prod.DescribeMultiplexError,
      },
      options,
    );
  }

  /**
   * Describe Multiplex Program
   *
   * @remarks
   * Get the details for a program in a multiplex.
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeMultiplexProgramError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeMultiplexProgram(
    request: Prod.DescribeMultiplexProgramRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeMultiplexProgramResponse, Prod.DescribeMultiplexProgramError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}/programs/{ProgramName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "MultiplexId", value: request.multiplexId, schema: s.string() },
          { name: "ProgramName", value: request.programName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeMultiplexProgramResponseSchema },
        errorFactory: Prod.DescribeMultiplexProgramError,
      },
      options,
    );
  }

  /**
   * Describe Network
   *
   * @remarks
   * Get details about a Network.
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeNetworkError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeNetwork(
    request: Prod.DescribeNetworkRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeNetworkResponse, Prod.DescribeNetworkError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/networks/{NetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "NetworkId", value: request.networkId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeNetworkResponseSchema },
        errorFactory: Prod.DescribeNetworkError,
      },
      options,
    );
  }

  /**
   * Describe Offering
   *
   * @remarks
   * Get details for an offering.
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeOfferingError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeOffering(
    request: Prod.DescribeOfferingRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeOfferingResponse, Prod.DescribeOfferingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/offerings/{OfferingId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OfferingId", value: request.offeringId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeOfferingResponseSchema },
        errorFactory: Prod.DescribeOfferingError,
      },
      options,
    );
  }

  /**
   * Describe Reservation
   *
   * @remarks
   * Get details for a reservation.
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeReservationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeReservation(
    request: Prod.DescribeReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeReservationResponse, Prod.DescribeReservationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/reservations/{ReservationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ReservationId", value: request.reservationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeReservationResponseSchema },
        errorFactory: Prod.DescribeReservationError,
      },
      options,
    );
  }

  /**
   * Describe Schedule
   *
   * @remarks
   * Get a channel schedule
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeScheduleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSchedule(
    request: Prod.DescribeScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeScheduleResponse, Prod.DescribeScheduleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}/schedule"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeScheduleResponseSchema },
        errorFactory: Prod.DescribeScheduleError,
      },
      options,
    );
  }

  /**
   * Describe Sdi Source
   *
   * @remarks
   * Gets details about a SdiSource.
   *
   * @returns Success
   *
   * @throws {@link Prod.DescribeSdiSourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSdiSource(
    request: Prod.DescribeSdiSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeSdiSourceResponse, Prod.DescribeSdiSourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/sdiSources/{SdiSourceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SdiSourceId", value: request.sdiSourceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeSdiSourceResponseSchema },
        errorFactory: Prod.DescribeSdiSourceError,
      },
      options,
    );
  }

  /**
   * Get Cloud Watch Alarm Template
   *
   * @remarks
   * Retrieves the specified cloudwatch alarm template.
   *
   * @returns Success
   *
   * @throws {@link Prod.GetCloudWatchAlarmTemplateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCloudWatchAlarmTemplate(
    request: Prod.GetCloudWatchAlarmTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCloudWatchAlarmTemplateResponse, Prod.GetCloudWatchAlarmTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/cloudwatch-alarm-templates/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCloudWatchAlarmTemplateResponseSchema },
        errorFactory: Prod.GetCloudWatchAlarmTemplateError,
      },
      options,
    );
  }

  /**
   * Get Cloud Watch Alarm Template Group
   *
   * @remarks
   * Retrieves the specified cloudwatch alarm template group.
   *
   * @returns Success
   *
   * @throws {@link Prod.GetCloudWatchAlarmTemplateGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCloudWatchAlarmTemplateGroup(
    request: Prod.GetCloudWatchAlarmTemplateGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCloudWatchAlarmTemplateGroupResponse, Prod.GetCloudWatchAlarmTemplateGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/cloudwatch-alarm-template-groups/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCloudWatchAlarmTemplateGroupResponseSchema },
        errorFactory: Prod.GetCloudWatchAlarmTemplateGroupError,
      },
      options,
    );
  }

  /**
   * Get Event Bridge Rule Template
   *
   * @remarks
   * Retrieves the specified eventbridge rule template.
   *
   * @returns Success
   *
   * @throws {@link Prod.GetEventBridgeRuleTemplateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEventBridgeRuleTemplate(
    request: Prod.GetEventBridgeRuleTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEventBridgeRuleTemplateResponse, Prod.GetEventBridgeRuleTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/eventbridge-rule-templates/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEventBridgeRuleTemplateResponseSchema },
        errorFactory: Prod.GetEventBridgeRuleTemplateError,
      },
      options,
    );
  }

  /**
   * Get Event Bridge Rule Template Group
   *
   * @remarks
   * Retrieves the specified eventbridge rule template group.
   *
   * @returns Success
   *
   * @throws {@link Prod.GetEventBridgeRuleTemplateGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEventBridgeRuleTemplateGroup(
    request: Prod.GetEventBridgeRuleTemplateGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEventBridgeRuleTemplateGroupResponse, Prod.GetEventBridgeRuleTemplateGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/eventbridge-rule-template-groups/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEventBridgeRuleTemplateGroupResponseSchema },
        errorFactory: Prod.GetEventBridgeRuleTemplateGroupError,
      },
      options,
    );
  }

  /**
   * Get Signal Map
   *
   * @remarks
   * Retrieves the specified signal map.
   *
   * @returns Success
   *
   * @throws {@link Prod.GetSignalMapError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSignalMap(
    request: Prod.GetSignalMapRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSignalMapResponse, Prod.GetSignalMapError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/signal-maps/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSignalMapResponseSchema },
        errorFactory: Prod.GetSignalMapError,
      },
      options,
    );
  }

  /**
   * List Channels
   *
   * @remarks
   * Produces list of channels that have been created
   *
   * @returns Success
   *
   * @throws {@link Prod.ListChannelsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listChannels(
    request: Prod.ListChannelsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListChannelsResponse, Prod.ListChannelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/channels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listChannelsResponseSchema },
        errorFactory: Prod.ListChannelsError,
      },
      options,
    );
  }

  /**
   * List Cloud Watch Alarm Template Groups
   *
   * @remarks
   * Lists cloudwatch alarm template groups.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListCloudWatchAlarmTemplateGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCloudWatchAlarmTemplateGroups(
    request: Prod.ListCloudWatchAlarmTemplateGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCloudWatchAlarmTemplateGroupsResponse, Prod.ListCloudWatchAlarmTemplateGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/cloudwatch-alarm-template-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "scope", value: request.scope, schema: s.optional(s.string()) },
          { name: "signalMapIdentifier", value: request.signalMapIdentifier, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCloudWatchAlarmTemplateGroupsResponseSchema },
        errorFactory: Prod.ListCloudWatchAlarmTemplateGroupsError,
      },
      options,
    );
  }

  /**
   * List Cloud Watch Alarm Templates
   *
   * @remarks
   * Lists cloudwatch alarm templates.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListCloudWatchAlarmTemplatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCloudWatchAlarmTemplates(
    request: Prod.ListCloudWatchAlarmTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCloudWatchAlarmTemplatesResponse, Prod.ListCloudWatchAlarmTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/cloudwatch-alarm-templates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "groupIdentifier", value: request.groupIdentifier, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "scope", value: request.scope, schema: s.optional(s.string()) },
          { name: "signalMapIdentifier", value: request.signalMapIdentifier, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCloudWatchAlarmTemplatesResponseSchema },
        errorFactory: Prod.ListCloudWatchAlarmTemplatesError,
      },
      options,
    );
  }

  /**
   * List Clusters
   *
   * @remarks
   * Retrieve the list of Clusters.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListClustersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listClusters(
    request: Prod.ListClustersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListClustersResponse, Prod.ListClustersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/clusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listClustersResponseSchema },
        errorFactory: Prod.ListClustersError,
      },
      options,
    );
  }

  /**
   * List Event Bridge Rule Template Groups
   *
   * @remarks
   * Lists eventbridge rule template groups.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListEventBridgeRuleTemplateGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEventBridgeRuleTemplateGroups(
    request: Prod.ListEventBridgeRuleTemplateGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListEventBridgeRuleTemplateGroupsResponse, Prod.ListEventBridgeRuleTemplateGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/eventbridge-rule-template-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "signalMapIdentifier", value: request.signalMapIdentifier, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEventBridgeRuleTemplateGroupsResponseSchema },
        errorFactory: Prod.ListEventBridgeRuleTemplateGroupsError,
      },
      options,
    );
  }

  /**
   * List Event Bridge Rule Templates
   *
   * @remarks
   * Lists eventbridge rule templates.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListEventBridgeRuleTemplatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEventBridgeRuleTemplates(
    request: Prod.ListEventBridgeRuleTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListEventBridgeRuleTemplatesResponse, Prod.ListEventBridgeRuleTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/eventbridge-rule-templates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "groupIdentifier", value: request.groupIdentifier, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "signalMapIdentifier", value: request.signalMapIdentifier, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEventBridgeRuleTemplatesResponseSchema },
        errorFactory: Prod.ListEventBridgeRuleTemplatesError,
      },
      options,
    );
  }

  /**
   * List Input Device Transfers
   *
   * @remarks
   * List input devices that are currently being transferred. List input devices that you are
   * transferring from your AWS account or input devices that another AWS account is transferring to
   * you.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListInputDeviceTransfersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInputDeviceTransfers(
    request: Prod.ListInputDeviceTransfersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInputDeviceTransfersResponse, Prod.ListInputDeviceTransfersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/inputDeviceTransfers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "transferType", value: request.transferType, schema: s.string() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInputDeviceTransfersResponseSchema },
        errorFactory: Prod.ListInputDeviceTransfersError,
      },
      options,
    );
  }

  /**
   * List Input Devices
   *
   * @remarks
   * List input devices
   *
   * @returns Success
   *
   * @throws {@link Prod.ListInputDevicesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInputDevices(
    request: Prod.ListInputDevicesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInputDevicesResponse, Prod.ListInputDevicesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/inputDevices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInputDevicesResponseSchema },
        errorFactory: Prod.ListInputDevicesError,
      },
      options,
    );
  }

  /**
   * List Input Security Groups
   *
   * @remarks
   * Produces a list of Input Security Groups for an account
   *
   * @returns Success
   *
   * @throws {@link Prod.ListInputSecurityGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInputSecurityGroups(
    request: Prod.ListInputSecurityGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInputSecurityGroupsResponse, Prod.ListInputSecurityGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/inputSecurityGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInputSecurityGroupsResponseSchema },
        errorFactory: Prod.ListInputSecurityGroupsError,
      },
      options,
    );
  }

  /**
   * List Inputs
   *
   * @remarks
   * Produces list of inputs that have been created
   *
   * @returns Success
   *
   * @throws {@link Prod.ListInputsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInputs(
    request: Prod.ListInputsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInputsResponse, Prod.ListInputsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/inputs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInputsResponseSchema },
        errorFactory: Prod.ListInputsError,
      },
      options,
    );
  }

  /**
   * List Multiplex Programs
   *
   * @remarks
   * List the programs that currently exist for a specific multiplex.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListMultiplexProgramsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMultiplexPrograms(
    request: Prod.ListMultiplexProgramsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMultiplexProgramsResponse, Prod.ListMultiplexProgramsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}/programs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MultiplexId", value: request.multiplexId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMultiplexProgramsResponseSchema },
        errorFactory: Prod.ListMultiplexProgramsError,
      },
      options,
    );
  }

  /**
   * List Multiplexes
   *
   * @remarks
   * Retrieve a list of the existing multiplexes.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListMultiplexesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMultiplexes(
    request: Prod.ListMultiplexesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMultiplexesResponse, Prod.ListMultiplexesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/multiplexes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMultiplexesResponseSchema },
        errorFactory: Prod.ListMultiplexesError,
      },
      options,
    );
  }

  /**
   * List Networks
   *
   * @remarks
   * Retrieve the list of Networks.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListNetworksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listNetworks(
    request: Prod.ListNetworksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListNetworksResponse, Prod.ListNetworksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/networks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listNetworksResponseSchema },
        errorFactory: Prod.ListNetworksError,
      },
      options,
    );
  }

  /**
   * List Offerings
   *
   * @remarks
   * List offerings available for purchase.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListOfferingsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listOfferings(
    request: Prod.ListOfferingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOfferingsResponse, Prod.ListOfferingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/offerings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "channelClass", value: request.channelClass, schema: s.optional(s.string()) },
          {
            name: "channelConfiguration",
            value: request.channelConfiguration,
            schema: s.optional(s.string()),
          },
          { name: "codec", value: request.codec, schema: s.optional(s.string()) },
          { name: "duration", value: request.duration, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "maximumBitrate", value: request.maximumBitrate, schema: s.optional(s.string()) },
          { name: "maximumFramerate", value: request.maximumFramerate, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "resolution", value: request.resolution, schema: s.optional(s.string()) },
          { name: "resourceType", value: request.resourceType, schema: s.optional(s.string()) },
          { name: "specialFeature", value: request.specialFeature, schema: s.optional(s.string()) },
          { name: "videoQuality", value: request.videoQuality, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOfferingsResponseSchema },
        errorFactory: Prod.ListOfferingsError,
      },
      options,
    );
  }

  /**
   * List Reservations
   *
   * @remarks
   * List purchased reservations.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListReservationsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReservations(
    request: Prod.ListReservationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListReservationsResponse, Prod.ListReservationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/reservations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "channelClass", value: request.channelClass, schema: s.optional(s.string()) },
          { name: "codec", value: request.codec, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "maximumBitrate", value: request.maximumBitrate, schema: s.optional(s.string()) },
          { name: "maximumFramerate", value: request.maximumFramerate, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "resolution", value: request.resolution, schema: s.optional(s.string()) },
          { name: "resourceType", value: request.resourceType, schema: s.optional(s.string()) },
          { name: "specialFeature", value: request.specialFeature, schema: s.optional(s.string()) },
          { name: "videoQuality", value: request.videoQuality, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listReservationsResponseSchema },
        errorFactory: Prod.ListReservationsError,
      },
      options,
    );
  }

  /**
   * List Sdi Sources
   *
   * @remarks
   * List all the SdiSources in the AWS account.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListSdiSourcesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSdiSources(
    request: Prod.ListSdiSourcesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSdiSourcesResponse, Prod.ListSdiSourcesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/sdiSources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSdiSourcesResponseSchema },
        errorFactory: Prod.ListSdiSourcesError,
      },
      options,
    );
  }

  /**
   * List Signal Maps
   *
   * @remarks
   * Lists signal maps.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListSignalMapsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSignalMaps(
    request: Prod.ListSignalMapsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSignalMapsResponse, Prod.ListSignalMapsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/signal-maps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "cloudWatchAlarmTemplateGroupIdentifier",
            value: request.cloudWatchAlarmTemplateGroupIdentifier,
            schema: s.optional(s.string()),
          },
          {
            name: "eventBridgeRuleTemplateGroupIdentifier",
            value: request.eventBridgeRuleTemplateGroupIdentifier,
            schema: s.optional(s.string()),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSignalMapsResponseSchema },
        errorFactory: Prod.ListSignalMapsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Produces list of tags that have been created for a resource
   *
   * @returns Success
   *
   * @throws {@link Prod.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Prod.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTagsForResourceResponse, Prod.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsForResourceResponseSchema },
        errorFactory: Prod.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Versions
   *
   * @remarks
   * Retrieves an array of all the encoder engine versions that are available in this AWS account.
   *
   * @returns Success
   *
   * @throws {@link Prod.ListVersionsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVersions(options?: RequestOptions): ApiPromise<ListVersionsResponse, Prod.ListVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/versions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listVersionsResponseSchema },
        errorFactory: Prod.ListVersionsError,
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
   * @throws {@link Prod.PurchaseOffering2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  purchaseOffering2(
    request: Prod.PurchaseOffering2Request,
    options?: RequestOptions,
  ): ApiPromise<PurchaseOfferingResponse, Prod.PurchaseOffering2Error> {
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
        errorFactory: Prod.PurchaseOffering2Error,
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
   * @throws {@link Prod.RebootInputDevice2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rebootInputDevice2(
    request: Prod.RebootInputDevice2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Prod.RebootInputDevice2Error> {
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
        errorFactory: Prod.RebootInputDevice2Error,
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
   * @throws {@link Prod.RejectInputDeviceTransfer2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rejectInputDeviceTransfer2(
    request: Prod.RejectInputDeviceTransfer2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Prod.RejectInputDeviceTransfer2Error> {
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
        errorFactory: Prod.RejectInputDeviceTransfer2Error,
      },
      options,
    );
  }

  /**
   * Start Channel
   *
   * @remarks
   * Starts an existing channel
   *
   * @returns Success
   *
   * @throws {@link Prod.StartChannelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startChannel(
    request: Prod.StartChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<StartChannelResponse, Prod.StartChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startChannelResponseSchema },
        errorFactory: Prod.StartChannelError,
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
   * @throws {@link Prod.StartInputDeviceMaintenanceWindow2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startInputDeviceMaintenanceWindow2(
    request: Prod.StartInputDeviceMaintenanceWindow2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Prod.StartInputDeviceMaintenanceWindow2Error> {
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
        errorFactory: Prod.StartInputDeviceMaintenanceWindow2Error,
      },
      options,
    );
  }

  /**
   * Start Multiplex
   *
   * @remarks
   * Start (run) the multiplex. Starting the multiplex does not start the channels. You must
   * explicitly start each channel.
   *
   * @returns Success
   *
   * @throws {@link Prod.StartMultiplexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startMultiplex(
    request: Prod.StartMultiplexRequest,
    options?: RequestOptions,
  ): ApiPromise<StartMultiplexResponse, Prod.StartMultiplexError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MultiplexId", value: request.multiplexId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startMultiplexResponseSchema },
        errorFactory: Prod.StartMultiplexError,
      },
      options,
    );
  }

  /**
   * Start Update Signal Map
   *
   * @remarks
   * Initiates an update for the specified signal map. Will discover a new signal map if a changed
   * discoveryEntryPointArn is provided.
   *
   * @returns Success
   *
   * @throws {@link Prod.StartUpdateSignalMapError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startUpdateSignalMap(
    request: Prod.StartUpdateSignalMapRequest,
    options?: RequestOptions,
  ): ApiPromise<StartUpdateSignalMapResponse, Prod.StartUpdateSignalMapError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/prod/signal-maps/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodSignalMapsRequestStartUpdateSignalMapSchema)),
        },
      },
      {
        success: { kind: "json", schema: startUpdateSignalMapResponseSchema },
        errorFactory: Prod.StartUpdateSignalMapError,
      },
      options,
    );
  }

  /**
   * Stop Channel
   *
   * @remarks
   * Stops a running channel
   *
   * @returns Success
   *
   * @throws {@link Prod.StopChannelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopChannel(
    request: Prod.StopChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<StopChannelResponse, Prod.StopChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopChannelResponseSchema },
        errorFactory: Prod.StopChannelError,
      },
      options,
    );
  }

  /**
   * Stop Multiplex
   *
   * @remarks
   * Stops a running multiplex. If the multiplex isn't running, this action has no effect.
   *
   * @returns Success
   *
   * @throws {@link Prod.StopMultiplexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopMultiplex(
    request: Prod.StopMultiplexRequest,
    options?: RequestOptions,
  ): ApiPromise<StopMultiplexResponse, Prod.StopMultiplexError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MultiplexId", value: request.multiplexId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopMultiplexResponseSchema },
        errorFactory: Prod.StopMultiplexError,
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
   * @throws {@link Prod.TransferInputDevice2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  transferInputDevice2(
    request: Prod.TransferInputDevice2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Prod.TransferInputDevice2Error> {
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
        errorFactory: Prod.TransferInputDevice2Error,
      },
      options,
    );
  }

  /**
   * Update Account Configuration
   *
   * @remarks
   * Update account configuration
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateAccountConfigurationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAccountConfiguration(
    request: Prod.UpdateAccountConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateAccountConfigurationResponse, Prod.UpdateAccountConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/accountConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeAccountConfigurationResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAccountConfigurationResponseSchema },
        errorFactory: Prod.UpdateAccountConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Channel
   *
   * @remarks
   * Updates a channel.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateChannelError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateChannel(
    request: Prod.UpdateChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateChannelResponse, Prod.UpdateChannelError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodChannelsRequestUpdateChannelSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateChannelResponseSchema },
        errorFactory: Prod.UpdateChannelError,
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
   * @throws {@link Prod.UpdateChannelClass2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateChannelClass2(
    request: Prod.UpdateChannelClass2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateChannelClassResponse, Prod.UpdateChannelClass2Error> {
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
        errorFactory: Prod.UpdateChannelClass2Error,
      },
      options,
    );
  }

  /**
   * Update Cloud Watch Alarm Template
   *
   * @remarks
   * Updates the specified cloudwatch alarm template.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateCloudWatchAlarmTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCloudWatchAlarmTemplate(
    request: Prod.UpdateCloudWatchAlarmTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateCloudWatchAlarmTemplateResponse, Prod.UpdateCloudWatchAlarmTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/prod/cloudwatch-alarm-templates/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => prodCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplateSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateCloudWatchAlarmTemplateResponseSchema },
        errorFactory: Prod.UpdateCloudWatchAlarmTemplateError,
      },
      options,
    );
  }

  /**
   * Update Cloud Watch Alarm Template Group
   *
   * @remarks
   * Updates the specified cloudwatch alarm template group.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateCloudWatchAlarmTemplateGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCloudWatchAlarmTemplateGroup(
    request: Prod.UpdateCloudWatchAlarmTemplateGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateCloudWatchAlarmTemplateGroupResponse, Prod.UpdateCloudWatchAlarmTemplateGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/prod/cloudwatch-alarm-template-groups/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => prodCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroupSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateCloudWatchAlarmTemplateGroupResponseSchema },
        errorFactory: Prod.UpdateCloudWatchAlarmTemplateGroupError,
      },
      options,
    );
  }

  /**
   * Update Cluster
   *
   * @remarks
   * Change the settings for a Cluster.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateClusterError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCluster(
    request: Prod.UpdateClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateClusterResponse, Prod.UpdateClusterError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ClusterId", value: request.clusterId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodClustersRequestUpdateClusterSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateClusterResponseSchema },
        errorFactory: Prod.UpdateClusterError,
      },
      options,
    );
  }

  /**
   * Update Event Bridge Rule Template
   *
   * @remarks
   * Updates the specified eventbridge rule template.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateEventBridgeRuleTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEventBridgeRuleTemplate(
    request: Prod.UpdateEventBridgeRuleTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEventBridgeRuleTemplateResponse, Prod.UpdateEventBridgeRuleTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/prod/eventbridge-rule-templates/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => prodEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplateSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateEventBridgeRuleTemplateResponseSchema },
        errorFactory: Prod.UpdateEventBridgeRuleTemplateError,
      },
      options,
    );
  }

  /**
   * Update Event Bridge Rule Template Group
   *
   * @remarks
   * Updates the specified eventbridge rule template group.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateEventBridgeRuleTemplateGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEventBridgeRuleTemplateGroup(
    request: Prod.UpdateEventBridgeRuleTemplateGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEventBridgeRuleTemplateGroupResponse, Prod.UpdateEventBridgeRuleTemplateGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/prod/eventbridge-rule-template-groups/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => prodEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroupSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateEventBridgeRuleTemplateGroupResponseSchema },
        errorFactory: Prod.UpdateEventBridgeRuleTemplateGroupError,
      },
      options,
    );
  }

  /**
   * Update Input
   *
   * @remarks
   * Updates an input.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateInputError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateInput(
    request: Prod.UpdateInputRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateInputResponse, Prod.UpdateInputError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/inputs/{InputId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputId", value: request.inputId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodInputsRequestUpdateInputSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateInputResponseSchema },
        errorFactory: Prod.UpdateInputError,
      },
      options,
    );
  }

  /**
   * Update Input Device
   *
   * @remarks
   * Updates the parameters for the input device.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateInputDeviceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateInputDevice(
    request: Prod.UpdateInputDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateInputDeviceResponse, Prod.UpdateInputDeviceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/inputDevices/{InputDeviceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InputDeviceId", value: request.inputDeviceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodInputDevicesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateInputDeviceResponseSchema },
        errorFactory: Prod.UpdateInputDeviceError,
      },
      options,
    );
  }

  /**
   * Update Input Security Group
   *
   * @remarks
   * Update an Input Security Group's Whilelists.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateInputSecurityGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateInputSecurityGroup(
    request: Prod.UpdateInputSecurityGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateInputSecurityGroupResponse, Prod.UpdateInputSecurityGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/inputSecurityGroups/{InputSecurityGroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InputSecurityGroupId", value: request.inputSecurityGroupId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodInputSecurityGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateInputSecurityGroupResponseSchema },
        errorFactory: Prod.UpdateInputSecurityGroupError,
      },
      options,
    );
  }

  /**
   * Update Multiplex
   *
   * @remarks
   * Updates a multiplex.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateMultiplexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMultiplex(
    request: Prod.UpdateMultiplexRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateMultiplexResponse, Prod.UpdateMultiplexError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MultiplexId", value: request.multiplexId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodMultiplexesRequestUpdateMultiplexSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateMultiplexResponseSchema },
        errorFactory: Prod.UpdateMultiplexError,
      },
      options,
    );
  }

  /**
   * Update Multiplex Program
   *
   * @remarks
   * Update a program in a multiplex.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateMultiplexProgramError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMultiplexProgram(
    request: Prod.UpdateMultiplexProgramRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateMultiplexProgramResponse, Prod.UpdateMultiplexProgramError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}/programs/{ProgramName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "MultiplexId", value: request.multiplexId, schema: s.string() },
          { name: "ProgramName", value: request.programName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodMultiplexesProgramsRequestUpdateMultiplexProgramSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateMultiplexProgramResponseSchema },
        errorFactory: Prod.UpdateMultiplexProgramError,
      },
      options,
    );
  }

  /**
   * Update Network
   *
   * @remarks
   * Change the settings for a Network.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateNetworkError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateNetwork(
    request: Prod.UpdateNetworkRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateNetworkResponse, Prod.UpdateNetworkError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/networks/{NetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "NetworkId", value: request.networkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodNetworksRequestUpdateNetworkSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateNetworkResponseSchema },
        errorFactory: Prod.UpdateNetworkError,
      },
      options,
    );
  }

  /**
   * Update Reservation
   *
   * @remarks
   * Update reservation.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateReservationError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateReservation(
    request: Prod.UpdateReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateReservationResponse, Prod.UpdateReservationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/reservations/{ReservationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ReservationId", value: request.reservationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodReservationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateReservationResponseSchema },
        errorFactory: Prod.UpdateReservationError,
      },
      options,
    );
  }

  /**
   * Update Sdi Source
   *
   * @remarks
   * Change some of the settings in an SdiSource.
   *
   * @returns Success
   *
   * @throws {@link Prod.UpdateSdiSourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSdiSource(
    request: Prod.UpdateSdiSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSdiSourceResponse, Prod.UpdateSdiSourceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/sdiSources/{SdiSourceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SdiSourceId", value: request.sdiSourceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodSdiSourcesRequestUpdateSdiSourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSdiSourceResponseSchema },
        errorFactory: Prod.UpdateSdiSourceError,
      },
      options,
    );
  }
}

export namespace Prod {
  export type AcceptInputDeviceTransfer2Request = {
    /** The unique ID of the input device to accept. For example, hd-123456789abcdef. */
    inputDeviceId: string;
  };

  export class AcceptInputDeviceTransfer2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<AcceptInputDeviceTransfer2Error> = [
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

  export type BatchDeleteRequest = {
    body?: ProdBatchDeleteRequest;
  };

  export class BatchDeleteError extends ApiError {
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

    static readonly errors: ErrorDecoders<BatchDeleteError> = [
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

  export type BatchStartRequest = {
    body?: ProdBatchStartRequest;
  };

  export class BatchStartError extends ApiError {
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

    static readonly errors: ErrorDecoders<BatchStartError> = [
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

  export type BatchStopRequest = {
    body?: ProdBatchStopRequest;
  };

  export class BatchStopError extends ApiError {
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

    static readonly errors: ErrorDecoders<BatchStopError> = [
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

  export type BatchUpdateScheduleRequest = {
    /** Id of the channel whose schedule is being updated. */
    channelId: string;
    body?: ProdChannelsScheduleRequest;
  };

  export class BatchUpdateScheduleError extends ApiError {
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

    static readonly errors: ErrorDecoders<BatchUpdateScheduleError> = [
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

  export type CancelInputDeviceTransfer2Request = {
    /** The unique ID of the input device to cancel. For example, hd-123456789abcdef. */
    inputDeviceId: string;
  };

  export class CancelInputDeviceTransfer2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<CancelInputDeviceTransfer2Error> = [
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

  export type ClaimDeviceRequest = {
    body?: ProdClaimDeviceRequest;
  };

  export class ClaimDeviceError extends ApiError {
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

    static readonly errors: ErrorDecoders<ClaimDeviceError> = [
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

  export type CreateChannelRequest = {
    body?: ProdChannelsRequest;
  };

  export class CreateChannelError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateChannelError> = [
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

  export type CreateCloudWatchAlarmTemplateRequest = {
    body?: ProdCloudwatchAlarmTemplatesRequest;
  };

  export class CreateCloudWatchAlarmTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCloudWatchAlarmTemplateError> = [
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

  export type CreateCloudWatchAlarmTemplateGroupRequest = {
    body?: ProdCloudwatchAlarmTemplateGroupsRequest;
  };

  export class CreateCloudWatchAlarmTemplateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCloudWatchAlarmTemplateGroupError> = [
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

  export type CreateClusterRequest = {
    body?: ProdClustersRequest;
  };

  export class CreateClusterError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateClusterError> = [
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

  export type CreateEventBridgeRuleTemplateRequest = {
    body?: ProdEventbridgeRuleTemplatesRequest;
  };

  export class CreateEventBridgeRuleTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventBridgeRuleTemplateError> = [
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

  export type CreateEventBridgeRuleTemplateGroupRequest = {
    body?: ProdEventbridgeRuleTemplateGroupsRequest;
  };

  export class CreateEventBridgeRuleTemplateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventBridgeRuleTemplateGroupError> = [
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

  export type CreateInputRequest = {
    body?: ProdInputsRequest;
  };

  export class CreateInputError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInputError> = [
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

  export type CreateInputSecurityGroupRequest = {
    body?: ProdInputSecurityGroupsRequest;
  };

  export class CreateInputSecurityGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInputSecurityGroupError> = [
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

  export type CreateMultiplexRequest = {
    body?: ProdMultiplexesRequest;
  };

  export class CreateMultiplexError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateMultiplexError> = [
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

  export type CreateMultiplexProgramRequest = {
    /** ID of the multiplex where the program is to be created. */
    multiplexId: string;
    body?: ProdMultiplexesProgramsRequest;
  };

  export class CreateMultiplexProgramError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateMultiplexProgramError> = [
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

  export type CreateNetworkRequest = {
    body?: ProdNetworksRequest;
  };

  export class CreateNetworkError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateNetworkError> = [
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

  export type CreatePartnerInput2Request = {
    /** Unique ID of the input. */
    inputId: string;
    body?: ProdInputsPartnersRequest;
  };

  export class CreatePartnerInput2Error extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePartnerInput2Error> = [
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

  export type CreateSdiSourceRequest = {
    body?: ProdSdiSourcesRequest;
  };

  export class CreateSdiSourceError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSdiSourceError> = [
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

  export type CreateSignalMapRequest = {
    body?: ProdSignalMapsRequest;
  };

  export class CreateSignalMapError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSignalMapError> = [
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

  export type CreateTagsRequest = {
    resourceArn: string;
    body?: ListTagsForResourceResponse;
  };

  export class CreateTagsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTagsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
    ];
  }

  export type DeleteChannelRequest = {
    /** Unique ID of the channel. */
    channelId: string;
  };

  export class DeleteChannelError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteChannelError> = [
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

  export type DeleteCloudWatchAlarmTemplateRequest = {
    /** A cloudwatch alarm template's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class DeleteCloudWatchAlarmTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCloudWatchAlarmTemplateError> = [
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

  export type DeleteCloudWatchAlarmTemplateGroupRequest = {
    /** A cloudwatch alarm template group's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class DeleteCloudWatchAlarmTemplateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCloudWatchAlarmTemplateGroupError> = [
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

  export type DeleteClusterRequest = {
    /** The ID of the cluster. */
    clusterId: string;
  };

  export class DeleteClusterError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteClusterError> = [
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

  export type DeleteEventBridgeRuleTemplateRequest = {
    /** An eventbridge rule template's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class DeleteEventBridgeRuleTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventBridgeRuleTemplateError> = [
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

  export type DeleteEventBridgeRuleTemplateGroupRequest = {
    /** An eventbridge rule template group's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class DeleteEventBridgeRuleTemplateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventBridgeRuleTemplateGroupError> = [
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

  export type DeleteInputRequest = {
    /** Unique ID of the input */
    inputId: string;
  };

  export class DeleteInputError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteInputError> = [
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

  export type DeleteInputSecurityGroupRequest = {
    /** The Input Security Group to delete */
    inputSecurityGroupId: string;
  };

  export class DeleteInputSecurityGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInputSecurityGroupError> = [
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

  export type DeleteMultiplexRequest = {
    /** The ID of the multiplex. */
    multiplexId: string;
  };

  export class DeleteMultiplexError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteMultiplexError> = [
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

  export type DeleteMultiplexProgramRequest = {
    /** The ID of the multiplex that the program belongs to. */
    multiplexId: string;
    /** The multiplex program name. */
    programName: string;
  };

  export class DeleteMultiplexProgramError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteMultiplexProgramError> = [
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

  export type DeleteNetworkRequest = {
    /** The ID of the network. */
    networkId: string;
  };

  export class DeleteNetworkError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteNetworkError> = [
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

  export type DeleteReservationRequest = {
    /** Unique reservation ID, e.g. '1234567' */
    reservationId: string;
  };

  export class DeleteReservationError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteReservationError> = [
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

  export type DeleteScheduleRequest = {
    /** Id of the channel whose schedule is being deleted. */
    channelId: string;
  };

  export class DeleteScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScheduleError> = [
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

  export type DeleteSdiSourceRequest = {
    /** The ID of the SdiSource. */
    sdiSourceId: string;
  };

  export class DeleteSdiSourceError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteSdiSourceError> = [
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

  export type DeleteSignalMapRequest = {
    /** A signal map's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class DeleteSignalMapError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSignalMapError> = [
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

  export type DeleteTagsRequest = {
    resourceArn: string;
    /** An array of tag keys to delete */
    tagKeys: string[];
  };

  export class DeleteTagsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTagsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
    ];
  }

  export class DescribeAccountConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccountConfigurationError> = [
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

  export type DescribeChannelRequest = {
    /** channel ID */
    channelId: string;
  };

  export class DescribeChannelError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeChannelError> = [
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

  export type DescribeClusterRequest = {
    /** The ID of the cluster. */
    clusterId: string;
  };

  export class DescribeClusterError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeClusterError> = [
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

  export type DescribeInputRequest = {
    /** Unique ID of the input */
    inputId: string;
  };

  export class DescribeInputError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInputError> = [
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

  export type DescribeInputDeviceRequest = {
    /** The unique ID of this input device. For example, hd-123456789abcdef. */
    inputDeviceId: string;
  };

  export class DescribeInputDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInputDeviceError> = [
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

  export type DescribeInputDeviceThumbnail2Request = {
    /** The unique ID of this input device. For example, hd-123456789abcdef. */
    inputDeviceId: string;
    /** The HTTP Accept header. Indicates the requested type for the thumbnail. */
    accept: Accept;
  };

  export class DescribeInputDeviceThumbnail2Error extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInputDeviceThumbnail2Error> = [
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

  export type DescribeInputSecurityGroupRequest = {
    /** The id of the Input Security Group to describe */
    inputSecurityGroupId: string;
  };

  export class DescribeInputSecurityGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInputSecurityGroupError> = [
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

  export type DescribeMultiplexRequest = {
    /** The ID of the multiplex. */
    multiplexId: string;
  };

  export class DescribeMultiplexError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMultiplexError> = [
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

  export type DescribeMultiplexProgramRequest = {
    /** The ID of the multiplex that the program belongs to. */
    multiplexId: string;
    /** The name of the program. */
    programName: string;
  };

  export class DescribeMultiplexProgramError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMultiplexProgramError> = [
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

  export type DescribeNetworkRequest = {
    /** The ID of the network. */
    networkId: string;
  };

  export class DescribeNetworkError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeNetworkError> = [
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

  export type DescribeOfferingRequest = {
    /** Unique offering ID, e.g. '87654321' */
    offeringId: string;
  };

  export class DescribeOfferingError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOfferingError> = [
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

  export type DescribeReservationRequest = {
    /** Unique reservation ID, e.g. '1234567' */
    reservationId: string;
  };

  export class DescribeReservationError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReservationError> = [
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

  export type DescribeScheduleRequest = {
    /** Id of the channel whose schedule is being updated. */
    channelId: string;
    maxResults?: number;
    nextToken?: string;
  };

  export class DescribeScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScheduleError> = [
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

  export type DescribeSdiSourceRequest = {
    /** Get details about an SdiSource. */
    sdiSourceId: string;
  };

  export class DescribeSdiSourceError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSdiSourceError> = [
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

  export type GetCloudWatchAlarmTemplateRequest = {
    /** A cloudwatch alarm template's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class GetCloudWatchAlarmTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCloudWatchAlarmTemplateError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type GetCloudWatchAlarmTemplateGroupRequest = {
    /** A cloudwatch alarm template group's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class GetCloudWatchAlarmTemplateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCloudWatchAlarmTemplateGroupError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type GetEventBridgeRuleTemplateRequest = {
    /** An eventbridge rule template's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class GetEventBridgeRuleTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventBridgeRuleTemplateError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type GetEventBridgeRuleTemplateGroupRequest = {
    /** An eventbridge rule template group's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class GetEventBridgeRuleTemplateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventBridgeRuleTemplateGroupError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type GetSignalMapRequest = {
    /** A signal map's identifier. Can be either be its id or current name. */
    identifier: string;
  };

  export class GetSignalMapError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSignalMapError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type ListChannelsRequest = {
    maxResults?: number;
    nextToken?: string;
  };

  export class ListChannelsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListChannelsError> = [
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

  export type ListCloudWatchAlarmTemplateGroupsRequest = {
    maxResults?: number;
    /** A token used to retrieve the next set of results in paginated list responses. */
    nextToken?: string;
    /**
     * Represents the scope of a resource, with options for all scopes, AWS provided resources, or
     * local resources.
     */
    scope?: string;
    /** A signal map's identifier. Can be either be its id or current name. */
    signalMapIdentifier?: string;
  };

  export class ListCloudWatchAlarmTemplateGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCloudWatchAlarmTemplateGroupsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type ListCloudWatchAlarmTemplatesRequest = {
    /** A cloudwatch alarm template group's identifier. Can be either be its id or current name. */
    groupIdentifier?: string;
    maxResults?: number;
    /** A token used to retrieve the next set of results in paginated list responses. */
    nextToken?: string;
    /**
     * Represents the scope of a resource, with options for all scopes, AWS provided resources, or
     * local resources.
     */
    scope?: string;
    /** A signal map's identifier. Can be either be its id or current name. */
    signalMapIdentifier?: string;
  };

  export class ListCloudWatchAlarmTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCloudWatchAlarmTemplatesError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type ListClustersRequest = {
    /** The maximum number of items to return. */
    maxResults?: number;
    /** The token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListClustersError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListClustersError> = [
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

  export type ListEventBridgeRuleTemplateGroupsRequest = {
    maxResults?: number;
    /** A token used to retrieve the next set of results in paginated list responses. */
    nextToken?: string;
    /** A signal map's identifier. Can be either be its id or current name. */
    signalMapIdentifier?: string;
  };

  export class ListEventBridgeRuleTemplateGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventBridgeRuleTemplateGroupsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type ListEventBridgeRuleTemplatesRequest = {
    /** An eventbridge rule template group's identifier. Can be either be its id or current name. */
    groupIdentifier?: string;
    maxResults?: number;
    /** A token used to retrieve the next set of results in paginated list responses. */
    nextToken?: string;
    /** A signal map's identifier. Can be either be its id or current name. */
    signalMapIdentifier?: string;
  };

  export class ListEventBridgeRuleTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventBridgeRuleTemplatesError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type ListInputDeviceTransfersRequest = {
    transferType: string;
    maxResults?: number;
    nextToken?: string;
  };

  export class ListInputDeviceTransfersError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInputDeviceTransfersError> = [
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
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type ListInputDevicesRequest = {
    maxResults?: number;
    nextToken?: string;
  };

  export class ListInputDevicesError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInputDevicesError> = [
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

  export type ListInputSecurityGroupsRequest = {
    maxResults?: number;
    nextToken?: string;
  };

  export class ListInputSecurityGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInputSecurityGroupsError> = [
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

  export type ListInputsRequest = {
    maxResults?: number;
    nextToken?: string;
  };

  export class ListInputsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInputsError> = [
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

  export type ListMultiplexProgramsRequest = {
    /** The ID of the multiplex that the programs belong to. */
    multiplexId: string;
    /** The maximum number of items to return. */
    maxResults?: number;
    /** The token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListMultiplexProgramsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMultiplexProgramsError> = [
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

  export type ListMultiplexesRequest = {
    /** The maximum number of items to return. */
    maxResults?: number;
    /** The token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListMultiplexesError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMultiplexesError> = [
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

  export type ListNetworksRequest = {
    /** The maximum number of items to return. */
    maxResults?: number;
    /** The token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListNetworksError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworksError> = [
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

  export type ListOfferingsRequest = {
    /** Filter by channel class, 'STANDARD' or 'SINGLE_PIPELINE' */
    channelClass?: string;
    /**
     * Filter to offerings that match the configuration of an existing channel, e.g. '2345678' (a
     * channel ID)
     */
    channelConfiguration?: string;
    /** Filter by codec, 'AVC', 'HEVC', 'MPEG2', 'AUDIO', 'LINK', or 'AV1' */
    codec?: string;
    /** Filter by offering duration, e.g. '12' */
    duration?: string;
    maxResults?: number;
    /** Filter by bitrate, 'MAX_10_MBPS', 'MAX_20_MBPS', or 'MAX_50_MBPS' */
    maximumBitrate?: string;
    /** Filter by framerate, 'MAX_30_FPS' or 'MAX_60_FPS' */
    maximumFramerate?: string;
    nextToken?: string;
    /** Filter by resolution, 'SD', 'HD', 'FHD', or 'UHD' */
    resolution?: string;
    /** Filter by resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL' */
    resourceType?: string;
    /** Filter by special feature, 'ADVANCED_AUDIO' or 'AUDIO_NORMALIZATION' */
    specialFeature?: string;
    /** Filter by video quality, 'STANDARD', 'ENHANCED', or 'PREMIUM' */
    videoQuality?: string;
  };

  export class ListOfferingsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOfferingsError> = [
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

  export type ListReservationsRequest = {
    /** Filter by channel class, 'STANDARD' or 'SINGLE_PIPELINE' */
    channelClass?: string;
    /** Filter by codec, 'AVC', 'HEVC', 'MPEG2', 'AUDIO', 'LINK', or 'AV1' */
    codec?: string;
    maxResults?: number;
    /** Filter by bitrate, 'MAX_10_MBPS', 'MAX_20_MBPS', or 'MAX_50_MBPS' */
    maximumBitrate?: string;
    /** Filter by framerate, 'MAX_30_FPS' or 'MAX_60_FPS' */
    maximumFramerate?: string;
    nextToken?: string;
    /** Filter by resolution, 'SD', 'HD', 'FHD', or 'UHD' */
    resolution?: string;
    /** Filter by resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL' */
    resourceType?: string;
    /** Filter by special feature, 'ADVANCED_AUDIO' or 'AUDIO_NORMALIZATION' */
    specialFeature?: string;
    /** Filter by video quality, 'STANDARD', 'ENHANCED', or 'PREMIUM' */
    videoQuality?: string;
  };

  export class ListReservationsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReservationsError> = [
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

  export type ListSdiSourcesRequest = {
    /** The maximum number of items to return. */
    maxResults?: number;
    /** The token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListSdiSourcesError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSdiSourcesError> = [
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

  export type ListSignalMapsRequest = {
    /** A cloudwatch alarm template group's identifier. Can be either be its id or current name. */
    cloudWatchAlarmTemplateGroupIdentifier?: string;
    /** An eventbridge rule template group's identifier. Can be either be its id or current name. */
    eventBridgeRuleTemplateGroupIdentifier?: string;
    maxResults?: number;
    /** A token used to retrieve the next set of results in paginated list responses. */
    nextToken?: string;
  };

  export class ListSignalMapsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSignalMapsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type ListTagsForResourceRequest = {
    resourceArn: string;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
    ];
  }

  export class ListVersionsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListVersionsError> = [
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

  export type PurchaseOffering2Request = {
    /** Offering to purchase, e.g. '87654321' */
    offeringId: string;
    body?: ProdOfferingsPurchaseRequest;
  };

  export class PurchaseOffering2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<PurchaseOffering2Error> = [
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

  export type RebootInputDevice2Request = {
    /** The unique ID of the input device to reboot. For example, hd-123456789abcdef. */
    inputDeviceId: string;
    body?: ProdInputDevicesRebootRequest;
  };

  export class RebootInputDevice2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<RebootInputDevice2Error> = [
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

  export type RejectInputDeviceTransfer2Request = {
    /** The unique ID of the input device to reject. For example, hd-123456789abcdef. */
    inputDeviceId: string;
  };

  export class RejectInputDeviceTransfer2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<RejectInputDeviceTransfer2Error> = [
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

  export type StartChannelRequest = {
    /** A request to start a channel */
    channelId: string;
  };

  export class StartChannelError extends ApiError {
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

    static readonly errors: ErrorDecoders<StartChannelError> = [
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

  export type StartInputDeviceMaintenanceWindow2Request = {
    /**
     * The unique ID of the input device to start a maintenance window for. For example,
     * hd-123456789abcdef.
     */
    inputDeviceId: string;
  };

  export class StartInputDeviceMaintenanceWindow2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<StartInputDeviceMaintenanceWindow2Error> = [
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

  export type StartMultiplexRequest = {
    /** The ID of the multiplex. */
    multiplexId: string;
  };

  export class StartMultiplexError extends ApiError {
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

    static readonly errors: ErrorDecoders<StartMultiplexError> = [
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

  export type StartUpdateSignalMapRequest = {
    /** A signal map's identifier. Can be either be its id or current name. */
    identifier: string;
    body?: ProdSignalMapsRequestStartUpdateSignalMap;
  };

  export class StartUpdateSignalMapError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartUpdateSignalMapError> = [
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

  export type StopChannelRequest = {
    /** A request to stop a running channel */
    channelId: string;
  };

  export class StopChannelError extends ApiError {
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

    static readonly errors: ErrorDecoders<StopChannelError> = [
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

  export type StopMultiplexRequest = {
    /** The ID of the multiplex. */
    multiplexId: string;
  };

  export class StopMultiplexError extends ApiError {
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

    static readonly errors: ErrorDecoders<StopMultiplexError> = [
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

  export type TransferInputDevice2Request = {
    /** The unique ID of this input device. For example, hd-123456789abcdef. */
    inputDeviceId: string;
    body?: ProdInputDevicesTransferRequest;
  };

  export class TransferInputDevice2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<TransferInputDevice2Error> = [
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

  export type UpdateAccountConfigurationRequest = {
    body?: DescribeAccountConfigurationResponse;
  };

  export class UpdateAccountConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccountConfigurationError> = [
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
      {
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type UpdateChannelRequest = {
    /** channel ID */
    channelId: string;
    body?: ProdChannelsRequestUpdateChannel;
  };

  export class UpdateChannelError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateChannelError> = [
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
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type UpdateChannelClass2Request = {
    /** Channel Id of the channel whose class should be updated. */
    channelId: string;
    body?: ProdChannelsChannelClassRequest;
  };

  export class UpdateChannelClass2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateChannelClass2Error> = [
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

  export type UpdateCloudWatchAlarmTemplateRequest = {
    /** A cloudwatch alarm template's identifier. Can be either be its id or current name. */
    identifier: string;
    body?: ProdCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplate;
  };

  export class UpdateCloudWatchAlarmTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCloudWatchAlarmTemplateError> = [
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

  export type UpdateCloudWatchAlarmTemplateGroupRequest = {
    /** A cloudwatch alarm template group's identifier. Can be either be its id or current name. */
    identifier: string;
    body?: ProdCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroup;
  };

  export class UpdateCloudWatchAlarmTemplateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCloudWatchAlarmTemplateGroupError> = [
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

  export type UpdateClusterRequest = {
    /** The ID of the cluster */
    clusterId: string;
    body?: ProdClustersRequestUpdateCluster;
  };

  export class UpdateClusterError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateClusterError> = [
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

  export type UpdateEventBridgeRuleTemplateRequest = {
    /** An eventbridge rule template's identifier. Can be either be its id or current name. */
    identifier: string;
    body?: ProdEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplate;
  };

  export class UpdateEventBridgeRuleTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventBridgeRuleTemplateError> = [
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

  export type UpdateEventBridgeRuleTemplateGroupRequest = {
    /** An eventbridge rule template group's identifier. Can be either be its id or current name. */
    identifier: string;
    body?: ProdEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroup;
  };

  export class UpdateEventBridgeRuleTemplateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventBridgeRuleTemplateGroupError> = [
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

  export type UpdateInputRequest = {
    /** Unique ID of the input. */
    inputId: string;
    body?: ProdInputsRequestUpdateInput;
  };

  export class UpdateInputError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInputError> = [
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
    ];
  }

  export type UpdateInputDeviceRequest = {
    /** The unique ID of the input device. For example, hd-123456789abcdef. */
    inputDeviceId: string;
    body?: ProdInputDevicesRequest;
  };

  export class UpdateInputDeviceError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateInputDeviceError> = [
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

  export type UpdateInputSecurityGroupRequest = {
    /** The id of the Input Security Group to update. */
    inputSecurityGroupId: string;
    body?: ProdInputSecurityGroupsRequest;
  };

  export class UpdateInputSecurityGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInputSecurityGroupError> = [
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
    ];
  }

  export type UpdateMultiplexRequest = {
    /** ID of the multiplex to update. */
    multiplexId: string;
    body?: ProdMultiplexesRequestUpdateMultiplex;
  };

  export class UpdateMultiplexError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMultiplexError> = [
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
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type UpdateMultiplexProgramRequest = {
    /** The ID of the multiplex of the program to update. */
    multiplexId: string;
    /** The name of the program to update. */
    programName: string;
    body?: ProdMultiplexesProgramsRequestUpdateMultiplexProgram;
  };

  export class UpdateMultiplexProgramError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMultiplexProgramError> = [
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
        on: 422,
        kind: "unprocessableEntityException",
        decode: { kind: "json", schema: unprocessableEntityExceptionSchema },
      },
    ];
  }

  export type UpdateNetworkRequest = {
    /** The ID of the network */
    networkId: string;
    body?: ProdNetworksRequestUpdateNetwork;
  };

  export class UpdateNetworkError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNetworkError> = [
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

  export type UpdateReservationRequest = {
    /** Unique reservation ID, e.g. '1234567' */
    reservationId: string;
    body?: ProdReservationsRequest;
  };

  export class UpdateReservationError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateReservationError> = [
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

  export type UpdateSdiSourceRequest = {
    /** The ID of the SdiSource */
    sdiSourceId: string;
    body?: ProdSdiSourcesRequestUpdateSdiSource;
  };

  export class UpdateSdiSourceError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSdiSourceError> = [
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
}
