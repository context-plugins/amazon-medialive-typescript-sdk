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
import { createNodeResponseSchema, type CreateNodeResponse } from "../models/create-node-response.js";
import { deleteNodeResponseSchema, type DeleteNodeResponse } from "../models/delete-node-response.js";
import { describeNodeResponseSchema, type DescribeNodeResponse } from "../models/describe-node-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  gatewayTimeoutExceptionSchema,
  type GatewayTimeoutException,
} from "../models/gateway-timeout-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listNodesResponseSchema, type ListNodesResponse } from "../models/list-nodes-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  prodClustersNodesRequestUpdateNodeSchema,
  type ProdClustersNodesRequestUpdateNode,
} from "../models/prod-clusters-nodes-request-update-node.js";
import {
  prodClustersNodesRequestSchema,
  type ProdClustersNodesRequest,
} from "../models/prod-clusters-nodes-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  unprocessableEntityExceptionSchema,
  type UnprocessableEntityException,
} from "../models/unprocessable-entity-exception.js";
import { updateNodeResponseSchema, type UpdateNodeResponse } from "../models/update-node-response.js";
import type { Servers } from "../servers.js";

export class Nodes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Node
   *
   * @remarks
   * Create a Node in the specified Cluster. You can also create Nodes using the
   * CreateNodeRegistrationScript. Note that you can't move a Node to another Cluster.
   *
   * @returns Success
   *
   * @throws {@link Nodes.CreateNodeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createNode(
    request: Nodes.CreateNodeRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateNodeResponse, Nodes.CreateNodeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}/nodes"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ClusterId", value: request.clusterId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prodClustersNodesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createNodeResponseSchema },
        errorFactory: Nodes.CreateNodeError,
      },
      options,
    );
  }

  /**
   * Delete Node
   *
   * @remarks
   * Delete a Node. The Node must be IDLE.
   *
   * @returns Success
   *
   * @throws {@link Nodes.DeleteNodeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteNode(
    request: Nodes.DeleteNodeRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteNodeResponse, Nodes.DeleteNodeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}/nodes/{NodeId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ClusterId", value: request.clusterId, schema: s.string() },
          { name: "NodeId", value: request.nodeId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteNodeResponseSchema },
        errorFactory: Nodes.DeleteNodeError,
      },
      options,
    );
  }

  /**
   * Describe Node
   *
   * @remarks
   * Get details about a Node in the specified Cluster.
   *
   * @returns Success
   *
   * @throws {@link Nodes.DescribeNodeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeNode(
    request: Nodes.DescribeNodeRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeNodeResponse, Nodes.DescribeNodeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}/nodes/{NodeId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ClusterId", value: request.clusterId, schema: s.string() },
          { name: "NodeId", value: request.nodeId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeNodeResponseSchema },
        errorFactory: Nodes.DescribeNodeError,
      },
      options,
    );
  }

  /**
   * List Nodes
   *
   * @remarks
   * Retrieve the list of Nodes.
   *
   * @returns Success
   *
   * @throws {@link Nodes.ListNodesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listNodes(
    request: Nodes.ListNodesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListNodesResponse, Nodes.ListNodesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}/nodes"),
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
        success: { kind: "json", schema: listNodesResponseSchema },
        errorFactory: Nodes.ListNodesError,
      },
      options,
    );
  }

  /**
   * Update Node
   *
   * @remarks
   * Change the settings for a Node.
   *
   * @returns Success
   *
   * @throws {@link Nodes.UpdateNodeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateNode(
    request: Nodes.UpdateNodeRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateNodeResponse, Nodes.UpdateNodeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/prod/clusters/{ClusterId}/nodes/{NodeId}"),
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
          schema: s.optional(s.lazy(() => prodClustersNodesRequestUpdateNodeSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateNodeResponseSchema },
        errorFactory: Nodes.UpdateNodeError,
      },
      options,
    );
  }
}

export namespace Nodes {
  export type CreateNodeRequest = {
    /** The ID of the cluster. */
    clusterId: string;
    body?: ProdClustersNodesRequest;
  };

  export class CreateNodeError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unprocessableEntityException", UnprocessableEntityException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateNodeError> = [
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

  export type DeleteNodeRequest = {
    /** The ID of the cluster */
    clusterId: string;
    /** The ID of the node. */
    nodeId: string;
  };

  export class DeleteNodeError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteNodeError> = [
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

  export type DescribeNodeRequest = {
    /** The ID of the cluster */
    clusterId: string;
    /** The ID of the node. */
    nodeId: string;
  };

  export class DescribeNodeError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeNodeError> = [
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

  export type ListNodesRequest = {
    /** The ID of the cluster */
    clusterId: string;
    /** The maximum number of items to return. */
    maxResults?: number;
    /** The token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListNodesError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNodesError> = [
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

  export type UpdateNodeRequest = {
    /** The ID of the cluster */
    clusterId: string;
    /** The ID of the node. */
    nodeId: string;
    body?: ProdClustersNodesRequestUpdateNode;
  };

  export class UpdateNodeError extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNodeError> = [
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
