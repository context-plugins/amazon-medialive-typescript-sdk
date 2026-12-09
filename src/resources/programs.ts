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
  createMultiplexProgramResponseSchema,
  type CreateMultiplexProgramResponse,
} from "../models/create-multiplex-program-response.js";
import {
  deleteMultiplexProgramResponseSchema,
  type DeleteMultiplexProgramResponse,
} from "../models/delete-multiplex-program-response.js";
import {
  describeMultiplexProgramResponseSchema,
  type DescribeMultiplexProgramResponse,
} from "../models/describe-multiplex-program-response.js";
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
  listMultiplexProgramsResponseSchema,
  type ListMultiplexProgramsResponse,
} from "../models/list-multiplex-programs-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  prodMultiplexesProgramsRequestUpdateMultiplexProgramSchema,
  type ProdMultiplexesProgramsRequestUpdateMultiplexProgram,
} from "../models/prod-multiplexes-programs-request-update-multiplex-program.js";
import {
  prodMultiplexesProgramsRequestSchema,
  type ProdMultiplexesProgramsRequest,
} from "../models/prod-multiplexes-programs-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  unprocessableEntityExceptionSchema,
  type UnprocessableEntityException,
} from "../models/unprocessable-entity-exception.js";
import {
  updateMultiplexProgramResponseSchema,
  type UpdateMultiplexProgramResponse,
} from "../models/update-multiplex-program-response.js";
import type { Servers } from "../servers.js";

export class Programs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Multiplex Program
   *
   * @remarks
   * Create a new program in the multiplex.
   *
   * @returns Success
   *
   * @throws {@link Programs.CreateMultiplexProgram2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMultiplexProgram2(
    request: Programs.CreateMultiplexProgram2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateMultiplexProgramResponse, Programs.CreateMultiplexProgram2Error> {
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
        errorFactory: Programs.CreateMultiplexProgram2Error,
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
   * @throws {@link Programs.DeleteMultiplexProgram2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMultiplexProgram2(
    request: Programs.DeleteMultiplexProgram2Request,
    options?: RequestOptions,
  ): ApiPromise<DeleteMultiplexProgramResponse, Programs.DeleteMultiplexProgram2Error> {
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
        errorFactory: Programs.DeleteMultiplexProgram2Error,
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
   * @throws {@link Programs.DescribeMultiplexProgram2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeMultiplexProgram2(
    request: Programs.DescribeMultiplexProgram2Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeMultiplexProgramResponse, Programs.DescribeMultiplexProgram2Error> {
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
        errorFactory: Programs.DescribeMultiplexProgram2Error,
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
   * @throws {@link Programs.ListMultiplexPrograms2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMultiplexPrograms2(
    request: Programs.ListMultiplexPrograms2Request,
    options?: RequestOptions,
  ): ApiPromise<ListMultiplexProgramsResponse, Programs.ListMultiplexPrograms2Error> {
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
        errorFactory: Programs.ListMultiplexPrograms2Error,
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
   * @throws {@link Programs.UpdateMultiplexProgram2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMedialiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMultiplexProgram2(
    request: Programs.UpdateMultiplexProgram2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateMultiplexProgramResponse, Programs.UpdateMultiplexProgram2Error> {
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
        errorFactory: Programs.UpdateMultiplexProgram2Error,
      },
      options,
    );
  }
}

export namespace Programs {
  export type CreateMultiplexProgram2Request = {
    /** ID of the multiplex where the program is to be created. */
    multiplexId: string;
    body?: ProdMultiplexesProgramsRequest;
  };

  export class CreateMultiplexProgram2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateMultiplexProgram2Error> = [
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

  export type DeleteMultiplexProgram2Request = {
    /** The ID of the multiplex that the program belongs to. */
    multiplexId: string;
    /** The multiplex program name. */
    programName: string;
  };

  export class DeleteMultiplexProgram2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteMultiplexProgram2Error> = [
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

  export type DescribeMultiplexProgram2Request = {
    /** The ID of the multiplex that the program belongs to. */
    multiplexId: string;
    /** The name of the program. */
    programName: string;
  };

  export class DescribeMultiplexProgram2Error extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMultiplexProgram2Error> = [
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

  export type ListMultiplexPrograms2Request = {
    /** The ID of the multiplex that the programs belong to. */
    multiplexId: string;
    /** The maximum number of items to return. */
    maxResults?: number;
    /** The token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListMultiplexPrograms2Error extends ApiError {
    declare readonly payload:
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"gatewayTimeoutException", GatewayTimeoutException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMultiplexPrograms2Error> = [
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

  export type UpdateMultiplexProgram2Request = {
    /** The ID of the multiplex of the program to update. */
    multiplexId: string;
    /** The name of the program to update. */
    programName: string;
    body?: ProdMultiplexesProgramsRequestUpdateMultiplexProgram;
  };

  export class UpdateMultiplexProgram2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateMultiplexProgram2Error> = [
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
}
