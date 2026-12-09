import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { badGatewayExceptionSchema, type BadGatewayException } from "../models/bad-gateway-exception.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  gatewayTimeoutExceptionSchema,
  type GatewayTimeoutException,
} from "../models/gateway-timeout-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listAlertsResponseSchema, type ListAlertsResponse } from "../models/list-alerts-response.js";
import {
  listClusterAlertsResponseSchema,
  type ListClusterAlertsResponse,
} from "../models/list-cluster-alerts-response.js";
import {
  listMultiplexAlertsResponseSchema,
  type ListMultiplexAlertsResponse,
} from "../models/list-multiplex-alerts-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import type { Servers } from "../servers.js";

export class Alerts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Alerts
   *
   * @remarks
   * List the alerts for a channel with optional filtering based on alert state.
   *
   * @returns Success
   *
   * @throws {@link Alerts.ListAlertsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAlerts(
    request: Alerts.ListAlertsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAlertsResponse, Alerts.ListAlertsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/channels/{ChannelId}/alerts"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelId", value: request.channelId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "stateFilter", value: request.stateFilter, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAlertsResponseSchema },
        errorFactory: Alerts.ListAlertsError,
      },
      options,
    );
  }

  /**
   * List Cluster Alerts
   *
   * @remarks
   * List the alerts for a cluster with optional filtering based on alert state.
   *
   * @returns Success
   *
   * @throws {@link Alerts.ListClusterAlertsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listClusterAlerts(
    request: Alerts.ListClusterAlertsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListClusterAlertsResponse, Alerts.ListClusterAlertsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}/alerts"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ClusterId", value: request.clusterId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "stateFilter", value: request.stateFilter, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listClusterAlertsResponseSchema },
        errorFactory: Alerts.ListClusterAlertsError,
      },
      options,
    );
  }

  /**
   * List Multiplex Alerts
   *
   * @remarks
   * List the alerts for a multiplex with optional filtering based on alert state.
   *
   * @returns Success
   *
   * @throws {@link Alerts.ListMultiplexAlertsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMultiplexAlerts(
    request: Alerts.ListMultiplexAlertsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMultiplexAlertsResponse, Alerts.ListMultiplexAlertsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/multiplexes/{MultiplexId}/alerts"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MultiplexId", value: request.multiplexId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "stateFilter", value: request.stateFilter, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMultiplexAlertsResponseSchema },
        errorFactory: Alerts.ListMultiplexAlertsError,
      },
      options,
    );
  }
}

export namespace Alerts {
  export type ListAlertsRequest = {
    /** The unique ID of the channel */
    channelId: string;
    /** The maximum number of items to return */
    maxResults?: number;
    /** The next pagination token */
    nextToken?: string;
    /**
     * Specifies the set of alerts to return based on their state. SET - Return only alerts with SET
     * state. CLEARED - Return only alerts with CLEARED state. ALL - Return all alerts.
     */
    stateFilter?: string;
  };

  export class ListAlertsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAlertsError> = [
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

  export type ListClusterAlertsRequest = {
    /** The unique ID of the cluster */
    clusterId: string;
    /** The maximum number of items to return */
    maxResults?: number;
    /** The next pagination token */
    nextToken?: string;
    /**
     * Specifies the set of alerts to return based on their state. SET - Return only alerts with SET
     * state. CLEARED - Return only alerts with CLEARED state. ALL - Return all alerts.
     */
    stateFilter?: string;
  };

  export class ListClusterAlertsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListClusterAlertsError> = [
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

  export type ListMultiplexAlertsRequest = {
    /** The unique ID of the multiplex */
    multiplexId: string;
    /** The maximum number of items to return */
    maxResults?: number;
    /** The next pagination token */
    nextToken?: string;
    /**
     * Specifies the set of alerts to return based on their state. SET - Return only alerts with SET
     * state. CLEARED - Return only alerts with CLEARED state. ALL - Return all alerts.
     */
    stateFilter?: string;
  };

  export class ListMultiplexAlertsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMultiplexAlertsError> = [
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
}
