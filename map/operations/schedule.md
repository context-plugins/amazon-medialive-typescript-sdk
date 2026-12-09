<!-- Generated file — do not edit; regenerated with the SDK. -->

# Schedule — operations

Accessor: `client.schedule` · Source: `src/resources/schedule.ts` · 3 operations · Request and error types: namespace `Schedule`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-medialive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchUpdateSchedule2

- **Signature**: `batchUpdateSchedule2(request: Schedule.BatchUpdateSchedule2Request, options?: RequestOptions): ApiPromise<BatchUpdateScheduleResponse, Schedule.BatchUpdateSchedule2Error>`
- **Wire**: `PUT /prod/channels/{ChannelId}/schedule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchUpdateScheduleResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Schedule.BatchUpdateSchedule2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedule.BatchUpdateSchedule2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelId` | `path` | `ChannelId` | `string` | yes |
| `body` | `body` | — | `ProdChannelsScheduleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdChannelsScheduleRequest` | `prodChannelsScheduleRequestSchema` | `src/models/prod-channels-schedule-request.ts` |
| `BatchUpdateScheduleResponse` | `batchUpdateScheduleResponseSchema` | `src/models/batch-update-schedule-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### deleteSchedule2

- **Signature**: `deleteSchedule2(request: Schedule.DeleteSchedule2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Schedule.DeleteSchedule2Error>`
- **Wire**: `DELETE /prod/channels/{ChannelId}/schedule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Schedule.DeleteSchedule2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedule.DeleteSchedule2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelId` | `path` | `ChannelId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeSchedule2

- **Signature**: `describeSchedule2(request: Schedule.DescribeSchedule2Request, options?: RequestOptions): ApiPromise<DescribeScheduleResponse, Schedule.DescribeSchedule2Error>`
- **Wire**: `GET /prod/channels/{ChannelId}/schedule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeScheduleResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Schedule.DescribeSchedule2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedule.DescribeSchedule2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelId` | `path` | `ChannelId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeScheduleResponse` | `describeScheduleResponseSchema` | `src/models/describe-schedule-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

