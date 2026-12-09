import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badGatewayExceptionSchema, type BadGatewayException } from "../models/bad-gateway-exception.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  batchUpdateScheduleResponseSchema,
  type BatchUpdateScheduleResponse,
} from "../models/batch-update-schedule-response.js";
import {
  describeScheduleResponseSchema,
  type DescribeScheduleResponse,
} from "../models/describe-schedule-response.js";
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
  prodChannelsScheduleRequestSchema,
  type ProdChannelsScheduleRequest,
} from "../models/prod-channels-schedule-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  unprocessableEntityExceptionSchema,
  type UnprocessableEntityException,
} from "../models/unprocessable-entity-exception.js";
import type { Servers } from "../servers.js";

export class Schedule {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Update Schedule
   *
   * @remarks
   * Update a channel schedule
   *
   * @returns Success
   *
   * @throws {@link Schedule.BatchUpdateSchedule2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchUpdateSchedule2(
    request: Schedule.BatchUpdateSchedule2Request,
    options?: RequestOptions,
  ): ApiPromise<BatchUpdateScheduleResponse, Schedule.BatchUpdateSchedule2Error> {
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
        errorFactory: Schedule.BatchUpdateSchedule2Error,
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
   * @throws {@link Schedule.DeleteSchedule2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSchedule2(
    request: Schedule.DeleteSchedule2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Schedule.DeleteSchedule2Error> {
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
        errorFactory: Schedule.DeleteSchedule2Error,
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
   * @throws {@link Schedule.DescribeSchedule2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSchedule2(
    request: Schedule.DescribeSchedule2Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeScheduleResponse, Schedule.DescribeSchedule2Error> {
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
        errorFactory: Schedule.DescribeSchedule2Error,
      },
      options,
    );
  }
}

export namespace Schedule {
  export type BatchUpdateSchedule2Request = {
    /** Id of the channel whose schedule is being updated. */
    channelId: string;
    body?: ProdChannelsScheduleRequest;
  };

  export class BatchUpdateSchedule2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<BatchUpdateSchedule2Error> = [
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

  export type DeleteSchedule2Request = {
    /** Id of the channel whose schedule is being deleted. */
    channelId: string;
  };

  export class DeleteSchedule2Error extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSchedule2Error> = [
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

  export type DescribeSchedule2Request = {
    /** Id of the channel whose schedule is being updated. */
    channelId: string;
    maxResults?: number;
    nextToken?: string;
  };

  export class DescribeSchedule2Error extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSchedule2Error> = [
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
