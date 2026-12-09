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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createChannelPlacementGroupResponseSchema,
  type CreateChannelPlacementGroupResponse,
} from "../models/create-channel-placement-group-response.js";
import {
  deleteChannelPlacementGroupResponseSchema,
  type DeleteChannelPlacementGroupResponse,
} from "../models/delete-channel-placement-group-response.js";
import {
  describeChannelPlacementGroupResponseSchema,
  type DescribeChannelPlacementGroupResponse,
} from "../models/describe-channel-placement-group-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  gatewayTimeoutExceptionSchema,
  type GatewayTimeoutException,
} from "../models/gateway-timeout-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listChannelPlacementGroupsResponseSchema,
  type ListChannelPlacementGroupsResponse,
} from "../models/list-channel-placement-groups-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  prodClustersChannelplacementgroupsRequestUpdateChannelPlacementGroupSchema,
  type ProdClustersChannelplacementgroupsRequestUpdateChannelPlacementGroup,
} from "../models/prod-clusters-channelplacementgroups-request-update-channel-placement-group.js";
import {
  prodClustersChannelplacementgroupsRequestSchema,
  type ProdClustersChannelplacementgroupsRequest,
} from "../models/prod-clusters-channelplacementgroups-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  unprocessableEntityExceptionSchema,
  type UnprocessableEntityException,
} from "../models/unprocessable-entity-exception.js";
import {
  updateChannelPlacementGroupResponseSchema,
  type UpdateChannelPlacementGroupResponse,
} from "../models/update-channel-placement-group-response.js";
import type { Servers } from "../servers.js";

export class Channelplacementgroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Channel Placement Group
   *
   * @remarks
   * Create a ChannelPlacementGroup in the specified Cluster. As part of the create operation, you
   * specify the Nodes to attach the group to.After you create a ChannelPlacementGroup, you add
   * Channels to the group (you do this by modifying the Channels to add them to a specific group).
   * You now have an association of Channels to ChannelPlacementGroup, and ChannelPlacementGroup to
   * Nodes. This association means that all the Channels in the group are able to run on any of the
   * Nodes associated with the group.
   *
   * @returns Success
   *
   * @throws {@link Channelplacementgroups.CreateChannelPlacementGroupError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createChannelPlacementGroup(
    request: Channelplacementgroups.CreateChannelPlacementGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateChannelPlacementGroupResponse,
    Channelplacementgroups.CreateChannelPlacementGroupError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}/channelplacementgroups"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ClusterId", value: request.clusterId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodClustersChannelplacementgroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createChannelPlacementGroupResponseSchema },
        errorFactory: Channelplacementgroups.CreateChannelPlacementGroupError,
      },
      options,
    );
  }

  /**
   * Delete Channel Placement Group
   *
   * @remarks
   * Delete the specified ChannelPlacementGroup that exists in the specified Cluster.
   *
   * @returns Success
   *
   * @throws {@link Channelplacementgroups.DeleteChannelPlacementGroupError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteChannelPlacementGroup(
    request: Channelplacementgroups.DeleteChannelPlacementGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteChannelPlacementGroupResponse,
    Channelplacementgroups.DeleteChannelPlacementGroupError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/prod/clusters/{ClusterId}/channelplacementgroups/{ChannelPlacementGroupId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ChannelPlacementGroupId", value: request.channelPlacementGroupId, schema: s.string() },
          { name: "ClusterId", value: request.clusterId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteChannelPlacementGroupResponseSchema },
        errorFactory: Channelplacementgroups.DeleteChannelPlacementGroupError,
      },
      options,
    );
  }

  /**
   * Describe Channel Placement Group
   *
   * @remarks
   * Get details about a ChannelPlacementGroup.
   *
   * @returns Success
   *
   * @throws {@link Channelplacementgroups.DescribeChannelPlacementGroupError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeChannelPlacementGroup(
    request: Channelplacementgroups.DescribeChannelPlacementGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeChannelPlacementGroupResponse,
    Channelplacementgroups.DescribeChannelPlacementGroupError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/prod/clusters/{ClusterId}/channelplacementgroups/{ChannelPlacementGroupId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ChannelPlacementGroupId", value: request.channelPlacementGroupId, schema: s.string() },
          { name: "ClusterId", value: request.clusterId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeChannelPlacementGroupResponseSchema },
        errorFactory: Channelplacementgroups.DescribeChannelPlacementGroupError,
      },
      options,
    );
  }

  /**
   * List Channel Placement Groups
   *
   * @remarks
   * Retrieve the list of ChannelPlacementGroups in the specified Cluster.
   *
   * @returns Success
   *
   * @throws {@link Channelplacementgroups.ListChannelPlacementGroupsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listChannelPlacementGroups(
    request: Channelplacementgroups.ListChannelPlacementGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListChannelPlacementGroupsResponse, Channelplacementgroups.ListChannelPlacementGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}/channelplacementgroups"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ClusterId", value: request.clusterId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listChannelPlacementGroupsResponseSchema },
        errorFactory: Channelplacementgroups.ListChannelPlacementGroupsError,
      },
      options,
    );
  }

  /**
   * Update Channel Placement Group
   *
   * @remarks
   * Change the settings for a ChannelPlacementGroup.
   *
   * @returns Success
   *
   * @throws {@link Channelplacementgroups.UpdateChannelPlacementGroupError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateChannelPlacementGroup(
    request: Channelplacementgroups.UpdateChannelPlacementGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateChannelPlacementGroupResponse,
    Channelplacementgroups.UpdateChannelPlacementGroupError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/prod/clusters/{ClusterId}/channelplacementgroups/{ChannelPlacementGroupId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ChannelPlacementGroupId", value: request.channelPlacementGroupId, schema: s.string() },
          { name: "ClusterId", value: request.clusterId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => prodClustersChannelplacementgroupsRequestUpdateChannelPlacementGroupSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateChannelPlacementGroupResponseSchema },
        errorFactory: Channelplacementgroups.UpdateChannelPlacementGroupError,
      },
      options,
    );
  }
}

export namespace Channelplacementgroups {
  export type CreateChannelPlacementGroupRequest = {
    /** The ID of the cluster. */
    clusterId: string;
    body?: ProdClustersChannelplacementgroupsRequest;
  };

  export class CreateChannelPlacementGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateChannelPlacementGroupError> = [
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

  export type DeleteChannelPlacementGroupRequest = {
    /** The ID of the channel placement group. */
    channelPlacementGroupId: string;
    /** The ID of the cluster. */
    clusterId: string;
  };

  export class DeleteChannelPlacementGroupError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteChannelPlacementGroupError> = [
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

  export type DescribeChannelPlacementGroupRequest = {
    /** The ID of the channel placement group. */
    channelPlacementGroupId: string;
    /** The ID of the cluster. */
    clusterId: string;
  };

  export class DescribeChannelPlacementGroupError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeChannelPlacementGroupError> = [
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

  export type ListChannelPlacementGroupsRequest = {
    /** The ID of the cluster */
    clusterId: string;
    /** The maximum number of items to return. */
    maxResults?: number;
    /** The token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListChannelPlacementGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListChannelPlacementGroupsError> = [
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

  export type UpdateChannelPlacementGroupRequest = {
    /** The ID of the channel placement group. */
    channelPlacementGroupId: string;
    /** The ID of the cluster. */
    clusterId: string;
    body?: ProdClustersChannelplacementgroupsRequestUpdateChannelPlacementGroup;
  };

  export class UpdateChannelPlacementGroupError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateChannelPlacementGroupError> = [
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
