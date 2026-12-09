<!-- Generated file — do not edit; regenerated with the SDK. -->

# Programs — operations

Accessor: `client.programs` · Source: `src/resources/programs.ts` · 5 operations · Request and error types: namespace `Programs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-medialive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMultiplexProgram2

- **Signature**: `createMultiplexProgram2(request: Programs.CreateMultiplexProgram2Request, options?: RequestOptions): ApiPromise<CreateMultiplexProgramResponse, Programs.CreateMultiplexProgram2Error>`
- **Wire**: `POST /prod/multiplexes/{MultiplexId}/programs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMultiplexProgramResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Programs.CreateMultiplexProgram2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Programs.CreateMultiplexProgram2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |
| `body` | `body` | — | `ProdMultiplexesProgramsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdMultiplexesProgramsRequest` | `prodMultiplexesProgramsRequestSchema` | `src/models/prod-multiplexes-programs-request.ts` |
| `CreateMultiplexProgramResponse` | `createMultiplexProgramResponseSchema` | `src/models/create-multiplex-program-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### deleteMultiplexProgram2

- **Signature**: `deleteMultiplexProgram2(request: Programs.DeleteMultiplexProgram2Request, options?: RequestOptions): ApiPromise<DeleteMultiplexProgramResponse, Programs.DeleteMultiplexProgram2Error>`
- **Wire**: `DELETE /prod/multiplexes/{MultiplexId}/programs/{ProgramName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMultiplexProgramResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Programs.DeleteMultiplexProgram2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Programs.DeleteMultiplexProgram2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |
| `programName` | `path` | `ProgramName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteMultiplexProgramResponse` | `deleteMultiplexProgramResponseSchema` | `src/models/delete-multiplex-program-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeMultiplexProgram2

- **Signature**: `describeMultiplexProgram2(request: Programs.DescribeMultiplexProgram2Request, options?: RequestOptions): ApiPromise<DescribeMultiplexProgramResponse, Programs.DescribeMultiplexProgram2Error>`
- **Wire**: `GET /prod/multiplexes/{MultiplexId}/programs/{ProgramName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeMultiplexProgramResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Programs.DescribeMultiplexProgram2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Programs.DescribeMultiplexProgram2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |
| `programName` | `path` | `ProgramName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeMultiplexProgramResponse` | `describeMultiplexProgramResponseSchema` | `src/models/describe-multiplex-program-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listMultiplexPrograms2

- **Signature**: `listMultiplexPrograms2(request: Programs.ListMultiplexPrograms2Request, options?: RequestOptions): ApiPromise<ListMultiplexProgramsResponse, Programs.ListMultiplexPrograms2Error>`
- **Wire**: `GET /prod/multiplexes/{MultiplexId}/programs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMultiplexProgramsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Programs.ListMultiplexPrograms2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Programs.ListMultiplexPrograms2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMultiplexProgramsResponse` | `listMultiplexProgramsResponseSchema` | `src/models/list-multiplex-programs-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateMultiplexProgram2

- **Signature**: `updateMultiplexProgram2(request: Programs.UpdateMultiplexProgram2Request, options?: RequestOptions): ApiPromise<UpdateMultiplexProgramResponse, Programs.UpdateMultiplexProgram2Error>`
- **Wire**: `PUT /prod/multiplexes/{MultiplexId}/programs/{ProgramName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMultiplexProgramResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Programs.UpdateMultiplexProgram2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Programs.UpdateMultiplexProgram2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |
| `programName` | `path` | `ProgramName` | `string` | yes |
| `body` | `body` | — | `ProdMultiplexesProgramsRequestUpdateMultiplexProgram` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdMultiplexesProgramsRequestUpdateMultiplexProgram` | `prodMultiplexesProgramsRequestUpdateMultiplexProgramSchema` | `src/models/prod-multiplexes-programs-request-update-multiplex-program.ts` |
| `UpdateMultiplexProgramResponse` | `updateMultiplexProgramResponseSchema` | `src/models/update-multiplex-program-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

