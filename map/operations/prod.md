<!-- Generated file — do not edit; regenerated with the SDK. -->

# Prod — operations

Accessor: `client.prod` · Source: `src/resources/prod.ts` · 102 operations · Request and error types: namespace `Prod`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-medialive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptInputDeviceTransfer2

- **Signature**: `acceptInputDeviceTransfer2(request: Prod.AcceptInputDeviceTransfer2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Prod.AcceptInputDeviceTransfer2Error>`
- **Wire**: `POST /prod/inputDevices/{InputDeviceId}/accept`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.AcceptInputDeviceTransfer2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.AcceptInputDeviceTransfer2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputDeviceId` | `path` | `InputDeviceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### batchDelete

- **Signature**: `batchDelete(request?: Prod.BatchDeleteRequest, options?: RequestOptions): ApiPromise<BatchDeleteResponse, Prod.BatchDeleteError>`
- **Wire**: `POST /prod/batch/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.BatchDeleteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.BatchDeleteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdBatchDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdBatchDeleteRequest` | `prodBatchDeleteRequestSchema` | `src/models/prod-batch-delete-request.ts` |
| `BatchDeleteResponse` | `batchDeleteResponseSchema` | `src/models/batch-delete-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### batchStart

- **Signature**: `batchStart(request?: Prod.BatchStartRequest, options?: RequestOptions): ApiPromise<BatchStartResponse, Prod.BatchStartError>`
- **Wire**: `POST /prod/batch/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchStartResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.BatchStartError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.BatchStartRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdBatchStartRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdBatchStartRequest` | `prodBatchStartRequestSchema` | `src/models/prod-batch-start-request.ts` |
| `BatchStartResponse` | `batchStartResponseSchema` | `src/models/batch-start-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### batchStop

- **Signature**: `batchStop(request?: Prod.BatchStopRequest, options?: RequestOptions): ApiPromise<BatchStopResponse, Prod.BatchStopError>`
- **Wire**: `POST /prod/batch/stop`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchStopResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.BatchStopError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.BatchStopRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdBatchStopRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdBatchStopRequest` | `prodBatchStopRequestSchema` | `src/models/prod-batch-stop-request.ts` |
| `BatchStopResponse` | `batchStopResponseSchema` | `src/models/batch-stop-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### batchUpdateSchedule

- **Signature**: `batchUpdateSchedule(request: Prod.BatchUpdateScheduleRequest, options?: RequestOptions): ApiPromise<BatchUpdateScheduleResponse, Prod.BatchUpdateScheduleError>`
- **Wire**: `PUT /prod/channels/{ChannelId}/schedule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchUpdateScheduleResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.BatchUpdateScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.BatchUpdateScheduleRequest` (2):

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

### cancelInputDeviceTransfer2

- **Signature**: `cancelInputDeviceTransfer2(request: Prod.CancelInputDeviceTransfer2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Prod.CancelInputDeviceTransfer2Error>`
- **Wire**: `POST /prod/inputDevices/{InputDeviceId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CancelInputDeviceTransfer2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CancelInputDeviceTransfer2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputDeviceId` | `path` | `InputDeviceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### claimDevice

- **Signature**: `claimDevice(request?: Prod.ClaimDeviceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Prod.ClaimDeviceError>`
- **Wire**: `POST /prod/claimDevice`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ClaimDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ClaimDeviceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdClaimDeviceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdClaimDeviceRequest` | `prodClaimDeviceRequestSchema` | `src/models/prod-claim-device-request.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### createChannel

- **Signature**: `createChannel(request?: Prod.CreateChannelRequest, options?: RequestOptions): ApiPromise<CreateChannelResponse, Prod.CreateChannelError>`
- **Wire**: `POST /prod/channels`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateChannelResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateChannelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdChannelsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdChannelsRequest` | `prodChannelsRequestSchema` | `src/models/prod-channels-request.ts` |
| `CreateChannelResponse` | `createChannelResponseSchema` | `src/models/create-channel-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### createCloudWatchAlarmTemplate

- **Signature**: `createCloudWatchAlarmTemplate(request?: Prod.CreateCloudWatchAlarmTemplateRequest, options?: RequestOptions): ApiPromise<CreateCloudWatchAlarmTemplateResponse, Prod.CreateCloudWatchAlarmTemplateError>`
- **Wire**: `POST /prod/cloudwatch-alarm-templates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCloudWatchAlarmTemplateResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateCloudWatchAlarmTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateCloudWatchAlarmTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdCloudwatchAlarmTemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdCloudwatchAlarmTemplatesRequest` | `prodCloudwatchAlarmTemplatesRequestSchema` | `src/models/prod-cloudwatch-alarm-templates-request.ts` |
| `CreateCloudWatchAlarmTemplateResponse` | `createCloudWatchAlarmTemplateResponseSchema` | `src/models/create-cloud-watch-alarm-template-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createCloudWatchAlarmTemplateGroup

- **Signature**: `createCloudWatchAlarmTemplateGroup(request?: Prod.CreateCloudWatchAlarmTemplateGroupRequest, options?: RequestOptions): ApiPromise<CreateCloudWatchAlarmTemplateGroupResponse, Prod.CreateCloudWatchAlarmTemplateGroupError>`
- **Wire**: `POST /prod/cloudwatch-alarm-template-groups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCloudWatchAlarmTemplateGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateCloudWatchAlarmTemplateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateCloudWatchAlarmTemplateGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdCloudwatchAlarmTemplateGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdCloudwatchAlarmTemplateGroupsRequest` | `prodCloudwatchAlarmTemplateGroupsRequestSchema` | `src/models/prod-cloudwatch-alarm-template-groups-request.ts` |
| `CreateCloudWatchAlarmTemplateGroupResponse` | `createCloudWatchAlarmTemplateGroupResponseSchema` | `src/models/create-cloud-watch-alarm-template-group-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createCluster

- **Signature**: `createCluster(request?: Prod.CreateClusterRequest, options?: RequestOptions): ApiPromise<CreateClusterResponse, Prod.CreateClusterError>`
- **Wire**: `POST /prod/clusters`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateClusterResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdClustersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdClustersRequest` | `prodClustersRequestSchema` | `src/models/prod-clusters-request.ts` |
| `CreateClusterResponse` | `createClusterResponseSchema` | `src/models/create-cluster-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createEventBridgeRuleTemplate

- **Signature**: `createEventBridgeRuleTemplate(request?: Prod.CreateEventBridgeRuleTemplateRequest, options?: RequestOptions): ApiPromise<CreateEventBridgeRuleTemplateResponse, Prod.CreateEventBridgeRuleTemplateError>`
- **Wire**: `POST /prod/eventbridge-rule-templates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEventBridgeRuleTemplateResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateEventBridgeRuleTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateEventBridgeRuleTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdEventbridgeRuleTemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdEventbridgeRuleTemplatesRequest` | `prodEventbridgeRuleTemplatesRequestSchema` | `src/models/prod-eventbridge-rule-templates-request.ts` |
| `CreateEventBridgeRuleTemplateResponse` | `createEventBridgeRuleTemplateResponseSchema` | `src/models/create-event-bridge-rule-template-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createEventBridgeRuleTemplateGroup

- **Signature**: `createEventBridgeRuleTemplateGroup(request?: Prod.CreateEventBridgeRuleTemplateGroupRequest, options?: RequestOptions): ApiPromise<CreateEventBridgeRuleTemplateGroupResponse, Prod.CreateEventBridgeRuleTemplateGroupError>`
- **Wire**: `POST /prod/eventbridge-rule-template-groups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEventBridgeRuleTemplateGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateEventBridgeRuleTemplateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateEventBridgeRuleTemplateGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdEventbridgeRuleTemplateGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdEventbridgeRuleTemplateGroupsRequest` | `prodEventbridgeRuleTemplateGroupsRequestSchema` | `src/models/prod-eventbridge-rule-template-groups-request.ts` |
| `CreateEventBridgeRuleTemplateGroupResponse` | `createEventBridgeRuleTemplateGroupResponseSchema` | `src/models/create-event-bridge-rule-template-group-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createInput

- **Signature**: `createInput(request?: Prod.CreateInputRequest, options?: RequestOptions): ApiPromise<CreateInputResponse, Prod.CreateInputError>`
- **Wire**: `POST /prod/inputs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateInputResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateInputRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdInputsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdInputsRequest` | `prodInputsRequestSchema` | `src/models/prod-inputs-request.ts` |
| `CreateInputResponse` | `createInputResponseSchema` | `src/models/create-input-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createInputSecurityGroup

- **Signature**: `createInputSecurityGroup(request?: Prod.CreateInputSecurityGroupRequest, options?: RequestOptions): ApiPromise<CreateInputSecurityGroupResponse, Prod.CreateInputSecurityGroupError>`
- **Wire**: `POST /prod/inputSecurityGroups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateInputSecurityGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateInputSecurityGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateInputSecurityGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdInputSecurityGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdInputSecurityGroupsRequest` | `prodInputSecurityGroupsRequestSchema` | `src/models/prod-input-security-groups-request.ts` |
| `CreateInputSecurityGroupResponse` | `createInputSecurityGroupResponseSchema` | `src/models/create-input-security-group-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createMultiplex

- **Signature**: `createMultiplex(request?: Prod.CreateMultiplexRequest, options?: RequestOptions): ApiPromise<CreateMultiplexResponse, Prod.CreateMultiplexError>`
- **Wire**: `POST /prod/multiplexes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMultiplexResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateMultiplexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateMultiplexRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdMultiplexesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdMultiplexesRequest` | `prodMultiplexesRequestSchema` | `src/models/prod-multiplexes-request.ts` |
| `CreateMultiplexResponse` | `createMultiplexResponseSchema` | `src/models/create-multiplex-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### createMultiplexProgram

- **Signature**: `createMultiplexProgram(request: Prod.CreateMultiplexProgramRequest, options?: RequestOptions): ApiPromise<CreateMultiplexProgramResponse, Prod.CreateMultiplexProgramError>`
- **Wire**: `POST /prod/multiplexes/{MultiplexId}/programs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMultiplexProgramResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateMultiplexProgramError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateMultiplexProgramRequest` (2):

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

### createNetwork

- **Signature**: `createNetwork(request?: Prod.CreateNetworkRequest, options?: RequestOptions): ApiPromise<CreateNetworkResponse, Prod.CreateNetworkError>`
- **Wire**: `POST /prod/networks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateNetworkResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateNetworkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdNetworksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdNetworksRequest` | `prodNetworksRequestSchema` | `src/models/prod-networks-request.ts` |
| `CreateNetworkResponse` | `createNetworkResponseSchema` | `src/models/create-network-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createPartnerInput2

- **Signature**: `createPartnerInput2(request: Prod.CreatePartnerInput2Request, options?: RequestOptions): ApiPromise<CreatePartnerInputResponse, Prod.CreatePartnerInput2Error>`
- **Wire**: `POST /prod/inputs/{InputId}/partners`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePartnerInputResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreatePartnerInput2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreatePartnerInput2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputId` | `path` | `InputId` | `string` | yes |
| `body` | `body` | — | `ProdInputsPartnersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdInputsPartnersRequest` | `prodInputsPartnersRequestSchema` | `src/models/prod-inputs-partners-request.ts` |
| `CreatePartnerInputResponse` | `createPartnerInputResponseSchema` | `src/models/create-partner-input-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createSdiSource

- **Signature**: `createSdiSource(request?: Prod.CreateSdiSourceRequest, options?: RequestOptions): ApiPromise<CreateSdiSourceResponse, Prod.CreateSdiSourceError>`
- **Wire**: `POST /prod/sdiSources`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSdiSourceResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateSdiSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateSdiSourceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdSdiSourcesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdSdiSourcesRequest` | `prodSdiSourcesRequestSchema` | `src/models/prod-sdi-sources-request.ts` |
| `CreateSdiSourceResponse` | `createSdiSourceResponseSchema` | `src/models/create-sdi-source-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createSignalMap

- **Signature**: `createSignalMap(request?: Prod.CreateSignalMapRequest, options?: RequestOptions): ApiPromise<CreateSignalMapResponse, Prod.CreateSignalMapError>`
- **Wire**: `POST /prod/signal-maps`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSignalMapResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateSignalMapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateSignalMapRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProdSignalMapsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdSignalMapsRequest` | `prodSignalMapsRequestSchema` | `src/models/prod-signal-maps-request.ts` |
| `CreateSignalMapResponse` | `createSignalMapResponseSchema` | `src/models/create-signal-map-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### createTags

- **Signature**: `createTags(request: Prod.CreateTagsRequest, options?: RequestOptions): ApiPromise<string, Prod.CreateTagsError>`
- **Wire**: `POST /prod/tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.CreateTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.CreateTagsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `ListTagsForResourceResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsForResourceResponse` | `listTagsForResourceResponseSchema` | `src/models/list-tags-for-resource-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |

### deleteChannel

- **Signature**: `deleteChannel(request: Prod.DeleteChannelRequest, options?: RequestOptions): ApiPromise<DeleteChannelResponse, Prod.DeleteChannelError>`
- **Wire**: `DELETE /prod/channels/{ChannelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteChannelResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteChannelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelId` | `path` | `ChannelId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteChannelResponse` | `deleteChannelResponseSchema` | `src/models/delete-channel-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteCloudWatchAlarmTemplate

- **Signature**: `deleteCloudWatchAlarmTemplate(request: Prod.DeleteCloudWatchAlarmTemplateRequest, options?: RequestOptions): ApiPromise<string, Prod.DeleteCloudWatchAlarmTemplateError>`
- **Wire**: `DELETE /prod/cloudwatch-alarm-templates/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteCloudWatchAlarmTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteCloudWatchAlarmTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteCloudWatchAlarmTemplateGroup

- **Signature**: `deleteCloudWatchAlarmTemplateGroup(request: Prod.DeleteCloudWatchAlarmTemplateGroupRequest, options?: RequestOptions): ApiPromise<string, Prod.DeleteCloudWatchAlarmTemplateGroupError>`
- **Wire**: `DELETE /prod/cloudwatch-alarm-template-groups/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteCloudWatchAlarmTemplateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteCloudWatchAlarmTemplateGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteCluster

- **Signature**: `deleteCluster(request: Prod.DeleteClusterRequest, options?: RequestOptions): ApiPromise<DeleteClusterResponse, Prod.DeleteClusterError>`
- **Wire**: `DELETE /prod/clusters/{ClusterId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteClusterResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteClusterResponse` | `deleteClusterResponseSchema` | `src/models/delete-cluster-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteEventBridgeRuleTemplate

- **Signature**: `deleteEventBridgeRuleTemplate(request: Prod.DeleteEventBridgeRuleTemplateRequest, options?: RequestOptions): ApiPromise<string, Prod.DeleteEventBridgeRuleTemplateError>`
- **Wire**: `DELETE /prod/eventbridge-rule-templates/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteEventBridgeRuleTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteEventBridgeRuleTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteEventBridgeRuleTemplateGroup

- **Signature**: `deleteEventBridgeRuleTemplateGroup(request: Prod.DeleteEventBridgeRuleTemplateGroupRequest, options?: RequestOptions): ApiPromise<string, Prod.DeleteEventBridgeRuleTemplateGroupError>`
- **Wire**: `DELETE /prod/eventbridge-rule-template-groups/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteEventBridgeRuleTemplateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteEventBridgeRuleTemplateGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteInput

- **Signature**: `deleteInput(request: Prod.DeleteInputRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Prod.DeleteInputError>`
- **Wire**: `DELETE /prod/inputs/{InputId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteInputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputId` | `path` | `InputId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteInputSecurityGroup

- **Signature**: `deleteInputSecurityGroup(request: Prod.DeleteInputSecurityGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Prod.DeleteInputSecurityGroupError>`
- **Wire**: `DELETE /prod/inputSecurityGroups/{InputSecurityGroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteInputSecurityGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteInputSecurityGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputSecurityGroupId` | `path` | `InputSecurityGroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteMultiplex

- **Signature**: `deleteMultiplex(request: Prod.DeleteMultiplexRequest, options?: RequestOptions): ApiPromise<DeleteMultiplexResponse, Prod.DeleteMultiplexError>`
- **Wire**: `DELETE /prod/multiplexes/{MultiplexId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMultiplexResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteMultiplexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteMultiplexRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteMultiplexResponse` | `deleteMultiplexResponseSchema` | `src/models/delete-multiplex-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteMultiplexProgram

- **Signature**: `deleteMultiplexProgram(request: Prod.DeleteMultiplexProgramRequest, options?: RequestOptions): ApiPromise<DeleteMultiplexProgramResponse, Prod.DeleteMultiplexProgramError>`
- **Wire**: `DELETE /prod/multiplexes/{MultiplexId}/programs/{ProgramName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMultiplexProgramResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteMultiplexProgramError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteMultiplexProgramRequest` (2):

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

### deleteNetwork

- **Signature**: `deleteNetwork(request: Prod.DeleteNetworkRequest, options?: RequestOptions): ApiPromise<DeleteNetworkResponse, Prod.DeleteNetworkError>`
- **Wire**: `DELETE /prod/networks/{NetworkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteNetworkResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteNetworkRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `networkId` | `path` | `NetworkId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteNetworkResponse` | `deleteNetworkResponseSchema` | `src/models/delete-network-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteReservation

- **Signature**: `deleteReservation(request: Prod.DeleteReservationRequest, options?: RequestOptions): ApiPromise<DeleteReservationResponse, Prod.DeleteReservationError>`
- **Wire**: `DELETE /prod/reservations/{ReservationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteReservationResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteReservationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `reservationId` | `path` | `ReservationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteReservationResponse` | `deleteReservationResponseSchema` | `src/models/delete-reservation-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteSchedule

- **Signature**: `deleteSchedule(request: Prod.DeleteScheduleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Prod.DeleteScheduleError>`
- **Wire**: `DELETE /prod/channels/{ChannelId}/schedule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteScheduleRequest` (1):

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

### deleteSdiSource

- **Signature**: `deleteSdiSource(request: Prod.DeleteSdiSourceRequest, options?: RequestOptions): ApiPromise<DeleteSdiSourceResponse, Prod.DeleteSdiSourceError>`
- **Wire**: `DELETE /prod/sdiSources/{SdiSourceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteSdiSourceResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteSdiSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteSdiSourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sdiSourceId` | `path` | `SdiSourceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSdiSourceResponse` | `deleteSdiSourceResponseSchema` | `src/models/delete-sdi-source-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteSignalMap

- **Signature**: `deleteSignalMap(request: Prod.DeleteSignalMapRequest, options?: RequestOptions): ApiPromise<string, Prod.DeleteSignalMapError>`
- **Wire**: `DELETE /prod/signal-maps/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteSignalMapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteSignalMapRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteTags

- **Signature**: `deleteTags(request: Prod.DeleteTagsRequest, options?: RequestOptions): ApiPromise<string, Prod.DeleteTagsError>`
- **Wire**: `DELETE /prod/tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DeleteTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DeleteTagsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `tagKeys` | `query` | — | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |

### describeAccountConfiguration

- **Signature**: `describeAccountConfiguration(options?: RequestOptions): ApiPromise<DescribeAccountConfigurationResponse, Prod.DescribeAccountConfigurationError>`
- **Wire**: `GET /prod/accountConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAccountConfigurationResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeAccountConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAccountConfigurationResponse` | `describeAccountConfigurationResponseSchema` | `src/models/describe-account-configuration-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeChannel

- **Signature**: `describeChannel(request: Prod.DescribeChannelRequest, options?: RequestOptions): ApiPromise<DescribeChannelResponse, Prod.DescribeChannelError>`
- **Wire**: `GET /prod/channels/{ChannelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeChannelResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeChannelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelId` | `path` | `ChannelId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeChannelResponse` | `describeChannelResponseSchema` | `src/models/describe-channel-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeCluster

- **Signature**: `describeCluster(request: Prod.DescribeClusterRequest, options?: RequestOptions): ApiPromise<DescribeClusterResponse, Prod.DescribeClusterError>`
- **Wire**: `GET /prod/clusters/{ClusterId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeClusterResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeClusterResponse` | `describeClusterResponseSchema` | `src/models/describe-cluster-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeInput

- **Signature**: `describeInput(request: Prod.DescribeInputRequest, options?: RequestOptions): ApiPromise<DescribeInputResponse, Prod.DescribeInputError>`
- **Wire**: `GET /prod/inputs/{InputId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeInputResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeInputRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputId` | `path` | `InputId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeInputResponse` | `describeInputResponseSchema` | `src/models/describe-input-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeInputDevice

- **Signature**: `describeInputDevice(request: Prod.DescribeInputDeviceRequest, options?: RequestOptions): ApiPromise<DescribeInputDeviceResponse, Prod.DescribeInputDeviceError>`
- **Wire**: `GET /prod/inputDevices/{InputDeviceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeInputDeviceResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeInputDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeInputDeviceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputDeviceId` | `path` | `InputDeviceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeInputDeviceResponse` | `describeInputDeviceResponseSchema` | `src/models/describe-input-device-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeInputDeviceThumbnail2

- **Signature**: `describeInputDeviceThumbnail2(request: Prod.DescribeInputDeviceThumbnail2Request, options?: RequestOptions): ApiPromise<DescribeInputDeviceThumbnailResponse, Prod.DescribeInputDeviceThumbnail2Error>`
- **Wire**: `GET /prod/inputDevices/{InputDeviceId}/thumbnailData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeInputDeviceThumbnailResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeInputDeviceThumbnail2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeInputDeviceThumbnail2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputDeviceId` | `path` | `InputDeviceId` | `string` | yes |
| `accept` | `header` | — | `Accept` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Accept` | `acceptSchema` | `src/models/accept.ts` |
| `DescribeInputDeviceThumbnailResponse` | `describeInputDeviceThumbnailResponseSchema` | `src/models/describe-input-device-thumbnail-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeInputSecurityGroup

- **Signature**: `describeInputSecurityGroup(request: Prod.DescribeInputSecurityGroupRequest, options?: RequestOptions): ApiPromise<DescribeInputSecurityGroupResponse, Prod.DescribeInputSecurityGroupError>`
- **Wire**: `GET /prod/inputSecurityGroups/{InputSecurityGroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeInputSecurityGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeInputSecurityGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeInputSecurityGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputSecurityGroupId` | `path` | `InputSecurityGroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeInputSecurityGroupResponse` | `describeInputSecurityGroupResponseSchema` | `src/models/describe-input-security-group-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeMultiplex

- **Signature**: `describeMultiplex(request: Prod.DescribeMultiplexRequest, options?: RequestOptions): ApiPromise<DescribeMultiplexResponse, Prod.DescribeMultiplexError>`
- **Wire**: `GET /prod/multiplexes/{MultiplexId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeMultiplexResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeMultiplexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeMultiplexRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeMultiplexResponse` | `describeMultiplexResponseSchema` | `src/models/describe-multiplex-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeMultiplexProgram

- **Signature**: `describeMultiplexProgram(request: Prod.DescribeMultiplexProgramRequest, options?: RequestOptions): ApiPromise<DescribeMultiplexProgramResponse, Prod.DescribeMultiplexProgramError>`
- **Wire**: `GET /prod/multiplexes/{MultiplexId}/programs/{ProgramName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeMultiplexProgramResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeMultiplexProgramError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeMultiplexProgramRequest` (2):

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

### describeNetwork

- **Signature**: `describeNetwork(request: Prod.DescribeNetworkRequest, options?: RequestOptions): ApiPromise<DescribeNetworkResponse, Prod.DescribeNetworkError>`
- **Wire**: `GET /prod/networks/{NetworkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeNetworkResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeNetworkRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `networkId` | `path` | `NetworkId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeNetworkResponse` | `describeNetworkResponseSchema` | `src/models/describe-network-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeOffering

- **Signature**: `describeOffering(request: Prod.DescribeOfferingRequest, options?: RequestOptions): ApiPromise<DescribeOfferingResponse, Prod.DescribeOfferingError>`
- **Wire**: `GET /prod/offerings/{OfferingId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeOfferingResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeOfferingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeOfferingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `offeringId` | `path` | `OfferingId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeOfferingResponse` | `describeOfferingResponseSchema` | `src/models/describe-offering-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeReservation

- **Signature**: `describeReservation(request: Prod.DescribeReservationRequest, options?: RequestOptions): ApiPromise<DescribeReservationResponse, Prod.DescribeReservationError>`
- **Wire**: `GET /prod/reservations/{ReservationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeReservationResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeReservationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `reservationId` | `path` | `ReservationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeReservationResponse` | `describeReservationResponseSchema` | `src/models/describe-reservation-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeSchedule

- **Signature**: `describeSchedule(request: Prod.DescribeScheduleRequest, options?: RequestOptions): ApiPromise<DescribeScheduleResponse, Prod.DescribeScheduleError>`
- **Wire**: `GET /prod/channels/{ChannelId}/schedule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeScheduleResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeScheduleRequest` (3):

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

### describeSdiSource

- **Signature**: `describeSdiSource(request: Prod.DescribeSdiSourceRequest, options?: RequestOptions): ApiPromise<DescribeSdiSourceResponse, Prod.DescribeSdiSourceError>`
- **Wire**: `GET /prod/sdiSources/{SdiSourceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeSdiSourceResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.DescribeSdiSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.DescribeSdiSourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sdiSourceId` | `path` | `SdiSourceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSdiSourceResponse` | `describeSdiSourceResponseSchema` | `src/models/describe-sdi-source-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getCloudWatchAlarmTemplate

- **Signature**: `getCloudWatchAlarmTemplate(request: Prod.GetCloudWatchAlarmTemplateRequest, options?: RequestOptions): ApiPromise<GetCloudWatchAlarmTemplateResponse, Prod.GetCloudWatchAlarmTemplateError>`
- **Wire**: `GET /prod/cloudwatch-alarm-templates/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCloudWatchAlarmTemplateResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.GetCloudWatchAlarmTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.GetCloudWatchAlarmTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCloudWatchAlarmTemplateResponse` | `getCloudWatchAlarmTemplateResponseSchema` | `src/models/get-cloud-watch-alarm-template-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getCloudWatchAlarmTemplateGroup

- **Signature**: `getCloudWatchAlarmTemplateGroup(request: Prod.GetCloudWatchAlarmTemplateGroupRequest, options?: RequestOptions): ApiPromise<GetCloudWatchAlarmTemplateGroupResponse, Prod.GetCloudWatchAlarmTemplateGroupError>`
- **Wire**: `GET /prod/cloudwatch-alarm-template-groups/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCloudWatchAlarmTemplateGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.GetCloudWatchAlarmTemplateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.GetCloudWatchAlarmTemplateGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCloudWatchAlarmTemplateGroupResponse` | `getCloudWatchAlarmTemplateGroupResponseSchema` | `src/models/get-cloud-watch-alarm-template-group-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getEventBridgeRuleTemplate

- **Signature**: `getEventBridgeRuleTemplate(request: Prod.GetEventBridgeRuleTemplateRequest, options?: RequestOptions): ApiPromise<GetEventBridgeRuleTemplateResponse, Prod.GetEventBridgeRuleTemplateError>`
- **Wire**: `GET /prod/eventbridge-rule-templates/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEventBridgeRuleTemplateResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.GetEventBridgeRuleTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.GetEventBridgeRuleTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEventBridgeRuleTemplateResponse` | `getEventBridgeRuleTemplateResponseSchema` | `src/models/get-event-bridge-rule-template-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getEventBridgeRuleTemplateGroup

- **Signature**: `getEventBridgeRuleTemplateGroup(request: Prod.GetEventBridgeRuleTemplateGroupRequest, options?: RequestOptions): ApiPromise<GetEventBridgeRuleTemplateGroupResponse, Prod.GetEventBridgeRuleTemplateGroupError>`
- **Wire**: `GET /prod/eventbridge-rule-template-groups/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEventBridgeRuleTemplateGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.GetEventBridgeRuleTemplateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.GetEventBridgeRuleTemplateGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEventBridgeRuleTemplateGroupResponse` | `getEventBridgeRuleTemplateGroupResponseSchema` | `src/models/get-event-bridge-rule-template-group-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getSignalMap

- **Signature**: `getSignalMap(request: Prod.GetSignalMapRequest, options?: RequestOptions): ApiPromise<GetSignalMapResponse, Prod.GetSignalMapError>`
- **Wire**: `GET /prod/signal-maps/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSignalMapResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.GetSignalMapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.GetSignalMapRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSignalMapResponse` | `getSignalMapResponseSchema` | `src/models/get-signal-map-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listChannels

- **Signature**: `listChannels(request?: Prod.ListChannelsRequest, options?: RequestOptions): ApiPromise<ListChannelsResponse, Prod.ListChannelsError>`
- **Wire**: `GET /prod/channels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListChannelsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListChannelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListChannelsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListChannelsResponse` | `listChannelsResponseSchema` | `src/models/list-channels-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listCloudWatchAlarmTemplateGroups

- **Signature**: `listCloudWatchAlarmTemplateGroups(request?: Prod.ListCloudWatchAlarmTemplateGroupsRequest, options?: RequestOptions): ApiPromise<ListCloudWatchAlarmTemplateGroupsResponse, Prod.ListCloudWatchAlarmTemplateGroupsError>`
- **Wire**: `GET /prod/cloudwatch-alarm-template-groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCloudWatchAlarmTemplateGroupsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListCloudWatchAlarmTemplateGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListCloudWatchAlarmTemplateGroupsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `scope` | `query` | `string` | no |
| `signalMapIdentifier` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCloudWatchAlarmTemplateGroupsResponse` | `listCloudWatchAlarmTemplateGroupsResponseSchema` | `src/models/list-cloud-watch-alarm-template-groups-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listCloudWatchAlarmTemplates

- **Signature**: `listCloudWatchAlarmTemplates(request?: Prod.ListCloudWatchAlarmTemplatesRequest, options?: RequestOptions): ApiPromise<ListCloudWatchAlarmTemplatesResponse, Prod.ListCloudWatchAlarmTemplatesError>`
- **Wire**: `GET /prod/cloudwatch-alarm-templates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCloudWatchAlarmTemplatesResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListCloudWatchAlarmTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListCloudWatchAlarmTemplatesRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupIdentifier` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `scope` | `query` | `string` | no |
| `signalMapIdentifier` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCloudWatchAlarmTemplatesResponse` | `listCloudWatchAlarmTemplatesResponseSchema` | `src/models/list-cloud-watch-alarm-templates-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listClusters

- **Signature**: `listClusters(request?: Prod.ListClustersRequest, options?: RequestOptions): ApiPromise<ListClustersResponse, Prod.ListClustersError>`
- **Wire**: `GET /prod/clusters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListClustersResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListClustersRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListClustersResponse` | `listClustersResponseSchema` | `src/models/list-clusters-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listEventBridgeRuleTemplateGroups

- **Signature**: `listEventBridgeRuleTemplateGroups(request?: Prod.ListEventBridgeRuleTemplateGroupsRequest, options?: RequestOptions): ApiPromise<ListEventBridgeRuleTemplateGroupsResponse, Prod.ListEventBridgeRuleTemplateGroupsError>`
- **Wire**: `GET /prod/eventbridge-rule-template-groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEventBridgeRuleTemplateGroupsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListEventBridgeRuleTemplateGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListEventBridgeRuleTemplateGroupsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `signalMapIdentifier` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEventBridgeRuleTemplateGroupsResponse` | `listEventBridgeRuleTemplateGroupsResponseSchema` | `src/models/list-event-bridge-rule-template-groups-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listEventBridgeRuleTemplates

- **Signature**: `listEventBridgeRuleTemplates(request?: Prod.ListEventBridgeRuleTemplatesRequest, options?: RequestOptions): ApiPromise<ListEventBridgeRuleTemplatesResponse, Prod.ListEventBridgeRuleTemplatesError>`
- **Wire**: `GET /prod/eventbridge-rule-templates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEventBridgeRuleTemplatesResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListEventBridgeRuleTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListEventBridgeRuleTemplatesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupIdentifier` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `signalMapIdentifier` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEventBridgeRuleTemplatesResponse` | `listEventBridgeRuleTemplatesResponseSchema` | `src/models/list-event-bridge-rule-templates-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listInputDeviceTransfers

- **Signature**: `listInputDeviceTransfers(request: Prod.ListInputDeviceTransfersRequest, options?: RequestOptions): ApiPromise<ListInputDeviceTransfersResponse, Prod.ListInputDeviceTransfersError>`
- **Wire**: `GET /prod/inputDeviceTransfers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInputDeviceTransfersResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListInputDeviceTransfersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListInputDeviceTransfersRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `transferType` | `query` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInputDeviceTransfersResponse` | `listInputDeviceTransfersResponseSchema` | `src/models/list-input-device-transfers-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### listInputDevices

- **Signature**: `listInputDevices(request?: Prod.ListInputDevicesRequest, options?: RequestOptions): ApiPromise<ListInputDevicesResponse, Prod.ListInputDevicesError>`
- **Wire**: `GET /prod/inputDevices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInputDevicesResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListInputDevicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListInputDevicesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInputDevicesResponse` | `listInputDevicesResponseSchema` | `src/models/list-input-devices-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listInputSecurityGroups

- **Signature**: `listInputSecurityGroups(request?: Prod.ListInputSecurityGroupsRequest, options?: RequestOptions): ApiPromise<ListInputSecurityGroupsResponse, Prod.ListInputSecurityGroupsError>`
- **Wire**: `GET /prod/inputSecurityGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInputSecurityGroupsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListInputSecurityGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListInputSecurityGroupsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInputSecurityGroupsResponse` | `listInputSecurityGroupsResponseSchema` | `src/models/list-input-security-groups-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listInputs

- **Signature**: `listInputs(request?: Prod.ListInputsRequest, options?: RequestOptions): ApiPromise<ListInputsResponse, Prod.ListInputsError>`
- **Wire**: `GET /prod/inputs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInputsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListInputsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListInputsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInputsResponse` | `listInputsResponseSchema` | `src/models/list-inputs-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listMultiplexPrograms

- **Signature**: `listMultiplexPrograms(request: Prod.ListMultiplexProgramsRequest, options?: RequestOptions): ApiPromise<ListMultiplexProgramsResponse, Prod.ListMultiplexProgramsError>`
- **Wire**: `GET /prod/multiplexes/{MultiplexId}/programs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMultiplexProgramsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListMultiplexProgramsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListMultiplexProgramsRequest` (3):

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

### listMultiplexes

- **Signature**: `listMultiplexes(request?: Prod.ListMultiplexesRequest, options?: RequestOptions): ApiPromise<ListMultiplexesResponse, Prod.ListMultiplexesError>`
- **Wire**: `GET /prod/multiplexes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMultiplexesResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListMultiplexesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListMultiplexesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMultiplexesResponse` | `listMultiplexesResponseSchema` | `src/models/list-multiplexes-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listNetworks

- **Signature**: `listNetworks(request?: Prod.ListNetworksRequest, options?: RequestOptions): ApiPromise<ListNetworksResponse, Prod.ListNetworksError>`
- **Wire**: `GET /prod/networks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListNetworksResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListNetworksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListNetworksRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListNetworksResponse` | `listNetworksResponseSchema` | `src/models/list-networks-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listOfferings

- **Signature**: `listOfferings(request?: Prod.ListOfferingsRequest, options?: RequestOptions): ApiPromise<ListOfferingsResponse, Prod.ListOfferingsError>`
- **Wire**: `GET /prod/offerings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOfferingsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListOfferingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListOfferingsRequest` (12):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `channelClass` | `query` | `string` | no |
| `channelConfiguration` | `query` | `string` | no |
| `codec` | `query` | `string` | no |
| `duration` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `maximumBitrate` | `query` | `string` | no |
| `maximumFramerate` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `resolution` | `query` | `string` | no |
| `resourceType` | `query` | `string` | no |
| `specialFeature` | `query` | `string` | no |
| `videoQuality` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListOfferingsResponse` | `listOfferingsResponseSchema` | `src/models/list-offerings-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listReservations

- **Signature**: `listReservations(request?: Prod.ListReservationsRequest, options?: RequestOptions): ApiPromise<ListReservationsResponse, Prod.ListReservationsError>`
- **Wire**: `GET /prod/reservations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListReservationsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListReservationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListReservationsRequest` (10):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `channelClass` | `query` | `string` | no |
| `codec` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `maximumBitrate` | `query` | `string` | no |
| `maximumFramerate` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `resolution` | `query` | `string` | no |
| `resourceType` | `query` | `string` | no |
| `specialFeature` | `query` | `string` | no |
| `videoQuality` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListReservationsResponse` | `listReservationsResponseSchema` | `src/models/list-reservations-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listSdiSources

- **Signature**: `listSdiSources(request?: Prod.ListSdiSourcesRequest, options?: RequestOptions): ApiPromise<ListSdiSourcesResponse, Prod.ListSdiSourcesError>`
- **Wire**: `GET /prod/sdiSources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSdiSourcesResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListSdiSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListSdiSourcesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSdiSourcesResponse` | `listSdiSourcesResponseSchema` | `src/models/list-sdi-sources-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listSignalMaps

- **Signature**: `listSignalMaps(request?: Prod.ListSignalMapsRequest, options?: RequestOptions): ApiPromise<ListSignalMapsResponse, Prod.ListSignalMapsError>`
- **Wire**: `GET /prod/signal-maps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSignalMapsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListSignalMapsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListSignalMapsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `cloudWatchAlarmTemplateGroupIdentifier` | `query` | `string` | no |
| `eventBridgeRuleTemplateGroupIdentifier` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSignalMapsResponse` | `listSignalMapsResponseSchema` | `src/models/list-signal-maps-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: Prod.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<ListTagsForResourceResponse, Prod.ListTagsForResourceError>`
- **Wire**: `GET /prod/tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTagsForResourceResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.ListTagsForResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsForResourceResponse` | `listTagsForResourceResponseSchema` | `src/models/list-tags-for-resource-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |

### listVersions

- **Signature**: `listVersions(options?: RequestOptions): ApiPromise<ListVersionsResponse, Prod.ListVersionsError>`
- **Wire**: `GET /prod/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListVersionsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.ListVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ListVersionsResponse` | `listVersionsResponseSchema` | `src/models/list-versions-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### purchaseOffering2

- **Signature**: `purchaseOffering2(request: Prod.PurchaseOffering2Request, options?: RequestOptions): ApiPromise<PurchaseOfferingResponse, Prod.PurchaseOffering2Error>`
- **Wire**: `POST /prod/offerings/{OfferingId}/purchase`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PurchaseOfferingResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.PurchaseOffering2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.PurchaseOffering2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `offeringId` | `path` | `OfferingId` | `string` | yes |
| `body` | `body` | — | `ProdOfferingsPurchaseRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdOfferingsPurchaseRequest` | `prodOfferingsPurchaseRequestSchema` | `src/models/prod-offerings-purchase-request.ts` |
| `PurchaseOfferingResponse` | `purchaseOfferingResponseSchema` | `src/models/purchase-offering-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### rebootInputDevice2

- **Signature**: `rebootInputDevice2(request: Prod.RebootInputDevice2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Prod.RebootInputDevice2Error>`
- **Wire**: `POST /prod/inputDevices/{InputDeviceId}/reboot`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.RebootInputDevice2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.RebootInputDevice2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputDeviceId` | `path` | `InputDeviceId` | `string` | yes |
| `body` | `body` | — | `ProdInputDevicesRebootRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdInputDevicesRebootRequest` | `prodInputDevicesRebootRequestSchema` | `src/models/prod-input-devices-reboot-request.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### rejectInputDeviceTransfer2

- **Signature**: `rejectInputDeviceTransfer2(request: Prod.RejectInputDeviceTransfer2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Prod.RejectInputDeviceTransfer2Error>`
- **Wire**: `POST /prod/inputDevices/{InputDeviceId}/reject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.RejectInputDeviceTransfer2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.RejectInputDeviceTransfer2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputDeviceId` | `path` | `InputDeviceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### startChannel

- **Signature**: `startChannel(request: Prod.StartChannelRequest, options?: RequestOptions): ApiPromise<StartChannelResponse, Prod.StartChannelError>`
- **Wire**: `POST /prod/channels/{ChannelId}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartChannelResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.StartChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.StartChannelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelId` | `path` | `ChannelId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartChannelResponse` | `startChannelResponseSchema` | `src/models/start-channel-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### startInputDeviceMaintenanceWindow2

- **Signature**: `startInputDeviceMaintenanceWindow2(request: Prod.StartInputDeviceMaintenanceWindow2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Prod.StartInputDeviceMaintenanceWindow2Error>`
- **Wire**: `POST /prod/inputDevices/{InputDeviceId}/startInputDeviceMaintenanceWindow`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.StartInputDeviceMaintenanceWindow2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.StartInputDeviceMaintenanceWindow2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputDeviceId` | `path` | `InputDeviceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### startMultiplex

- **Signature**: `startMultiplex(request: Prod.StartMultiplexRequest, options?: RequestOptions): ApiPromise<StartMultiplexResponse, Prod.StartMultiplexError>`
- **Wire**: `POST /prod/multiplexes/{MultiplexId}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartMultiplexResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.StartMultiplexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.StartMultiplexRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartMultiplexResponse` | `startMultiplexResponseSchema` | `src/models/start-multiplex-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### startUpdateSignalMap

- **Signature**: `startUpdateSignalMap(request: Prod.StartUpdateSignalMapRequest, options?: RequestOptions): ApiPromise<StartUpdateSignalMapResponse, Prod.StartUpdateSignalMapError>`
- **Wire**: `PATCH /prod/signal-maps/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartUpdateSignalMapResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.StartUpdateSignalMapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.StartUpdateSignalMapRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `ProdSignalMapsRequestStartUpdateSignalMap` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdSignalMapsRequestStartUpdateSignalMap` | `prodSignalMapsRequestStartUpdateSignalMapSchema` | `src/models/prod-signal-maps-request-start-update-signal-map.ts` |
| `StartUpdateSignalMapResponse` | `startUpdateSignalMapResponseSchema` | `src/models/start-update-signal-map-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### stopChannel

- **Signature**: `stopChannel(request: Prod.StopChannelRequest, options?: RequestOptions): ApiPromise<StopChannelResponse, Prod.StopChannelError>`
- **Wire**: `POST /prod/channels/{ChannelId}/stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopChannelResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.StopChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.StopChannelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelId` | `path` | `ChannelId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopChannelResponse` | `stopChannelResponseSchema` | `src/models/stop-channel-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### stopMultiplex

- **Signature**: `stopMultiplex(request: Prod.StopMultiplexRequest, options?: RequestOptions): ApiPromise<StopMultiplexResponse, Prod.StopMultiplexError>`
- **Wire**: `POST /prod/multiplexes/{MultiplexId}/stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopMultiplexResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.StopMultiplexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.StopMultiplexRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopMultiplexResponse` | `stopMultiplexResponseSchema` | `src/models/stop-multiplex-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### transferInputDevice2

- **Signature**: `transferInputDevice2(request: Prod.TransferInputDevice2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Prod.TransferInputDevice2Error>`
- **Wire**: `POST /prod/inputDevices/{InputDeviceId}/transfer`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.TransferInputDevice2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.TransferInputDevice2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputDeviceId` | `path` | `InputDeviceId` | `string` | yes |
| `body` | `body` | — | `ProdInputDevicesTransferRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdInputDevicesTransferRequest` | `prodInputDevicesTransferRequestSchema` | `src/models/prod-input-devices-transfer-request.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### updateAccountConfiguration

- **Signature**: `updateAccountConfiguration(request?: Prod.UpdateAccountConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateAccountConfigurationResponse, Prod.UpdateAccountConfigurationError>`
- **Wire**: `PUT /prod/accountConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAccountConfigurationResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateAccountConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateAccountConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeAccountConfigurationResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAccountConfigurationResponse` | `describeAccountConfigurationResponseSchema` | `src/models/describe-account-configuration-response.ts` |
| `UpdateAccountConfigurationResponse` | `updateAccountConfigurationResponseSchema` | `src/models/update-account-configuration-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### updateChannel

- **Signature**: `updateChannel(request: Prod.UpdateChannelRequest, options?: RequestOptions): ApiPromise<UpdateChannelResponse, Prod.UpdateChannelError>`
- **Wire**: `PUT /prod/channels/{ChannelId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateChannelResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateChannelRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelId` | `path` | `ChannelId` | `string` | yes |
| `body` | `body` | — | `ProdChannelsRequestUpdateChannel` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdChannelsRequestUpdateChannel` | `prodChannelsRequestUpdateChannelSchema` | `src/models/prod-channels-request-update-channel.ts` |
| `UpdateChannelResponse` | `updateChannelResponseSchema` | `src/models/update-channel-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### updateChannelClass2

- **Signature**: `updateChannelClass2(request: Prod.UpdateChannelClass2Request, options?: RequestOptions): ApiPromise<UpdateChannelClassResponse, Prod.UpdateChannelClass2Error>`
- **Wire**: `PUT /prod/channels/{ChannelId}/channelClass`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateChannelClassResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateChannelClass2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateChannelClass2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelId` | `path` | `ChannelId` | `string` | yes |
| `body` | `body` | — | `ProdChannelsChannelClassRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdChannelsChannelClassRequest` | `prodChannelsChannelClassRequestSchema` | `src/models/prod-channels-channel-class-request.ts` |
| `UpdateChannelClassResponse` | `updateChannelClassResponseSchema` | `src/models/update-channel-class-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### updateCloudWatchAlarmTemplate

- **Signature**: `updateCloudWatchAlarmTemplate(request: Prod.UpdateCloudWatchAlarmTemplateRequest, options?: RequestOptions): ApiPromise<UpdateCloudWatchAlarmTemplateResponse, Prod.UpdateCloudWatchAlarmTemplateError>`
- **Wire**: `PATCH /prod/cloudwatch-alarm-templates/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCloudWatchAlarmTemplateResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateCloudWatchAlarmTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateCloudWatchAlarmTemplateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `ProdCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplate` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplate` | `prodCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplateSchema` | `src/models/prod-cloudwatch-alarm-templates-request-update-cloud-watch-alarm-template.ts` |
| `UpdateCloudWatchAlarmTemplateResponse` | `updateCloudWatchAlarmTemplateResponseSchema` | `src/models/update-cloud-watch-alarm-template-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateCloudWatchAlarmTemplateGroup

- **Signature**: `updateCloudWatchAlarmTemplateGroup(request: Prod.UpdateCloudWatchAlarmTemplateGroupRequest, options?: RequestOptions): ApiPromise<UpdateCloudWatchAlarmTemplateGroupResponse, Prod.UpdateCloudWatchAlarmTemplateGroupError>`
- **Wire**: `PATCH /prod/cloudwatch-alarm-template-groups/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCloudWatchAlarmTemplateGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateCloudWatchAlarmTemplateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateCloudWatchAlarmTemplateGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `ProdCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroup` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroup` | `prodCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroupSchema` | `src/models/prod-cloudwatch-alarm-template-groups-request-update-cloud-watch-alarm-template-group.ts` |
| `UpdateCloudWatchAlarmTemplateGroupResponse` | `updateCloudWatchAlarmTemplateGroupResponseSchema` | `src/models/update-cloud-watch-alarm-template-group-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateCluster

- **Signature**: `updateCluster(request: Prod.UpdateClusterRequest, options?: RequestOptions): ApiPromise<UpdateClusterResponse, Prod.UpdateClusterError>`
- **Wire**: `PUT /prod/clusters/{ClusterId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateClusterResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateClusterRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |
| `body` | `body` | — | `ProdClustersRequestUpdateCluster` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdClustersRequestUpdateCluster` | `prodClustersRequestUpdateClusterSchema` | `src/models/prod-clusters-request-update-cluster.ts` |
| `UpdateClusterResponse` | `updateClusterResponseSchema` | `src/models/update-cluster-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateEventBridgeRuleTemplate

- **Signature**: `updateEventBridgeRuleTemplate(request: Prod.UpdateEventBridgeRuleTemplateRequest, options?: RequestOptions): ApiPromise<UpdateEventBridgeRuleTemplateResponse, Prod.UpdateEventBridgeRuleTemplateError>`
- **Wire**: `PATCH /prod/eventbridge-rule-templates/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEventBridgeRuleTemplateResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateEventBridgeRuleTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateEventBridgeRuleTemplateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `ProdEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplate` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplate` | `prodEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplateSchema` | `src/models/prod-eventbridge-rule-templates-request-update-event-bridge-rule-template.ts` |
| `UpdateEventBridgeRuleTemplateResponse` | `updateEventBridgeRuleTemplateResponseSchema` | `src/models/update-event-bridge-rule-template-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateEventBridgeRuleTemplateGroup

- **Signature**: `updateEventBridgeRuleTemplateGroup(request: Prod.UpdateEventBridgeRuleTemplateGroupRequest, options?: RequestOptions): ApiPromise<UpdateEventBridgeRuleTemplateGroupResponse, Prod.UpdateEventBridgeRuleTemplateGroupError>`
- **Wire**: `PATCH /prod/eventbridge-rule-template-groups/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEventBridgeRuleTemplateGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateEventBridgeRuleTemplateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateEventBridgeRuleTemplateGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `ProdEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroup` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroup` | `prodEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroupSchema` | `src/models/prod-eventbridge-rule-template-groups-request-update-event-bridge-rule-template-group.ts` |
| `UpdateEventBridgeRuleTemplateGroupResponse` | `updateEventBridgeRuleTemplateGroupResponseSchema` | `src/models/update-event-bridge-rule-template-group-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateInput

- **Signature**: `updateInput(request: Prod.UpdateInputRequest, options?: RequestOptions): ApiPromise<UpdateInputResponse, Prod.UpdateInputError>`
- **Wire**: `PUT /prod/inputs/{InputId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateInputResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateInputError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateInputRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputId` | `path` | `InputId` | `string` | yes |
| `body` | `body` | — | `ProdInputsRequestUpdateInput` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdInputsRequestUpdateInput` | `prodInputsRequestUpdateInputSchema` | `src/models/prod-inputs-request-update-input.ts` |
| `UpdateInputResponse` | `updateInputResponseSchema` | `src/models/update-input-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |

### updateInputDevice

- **Signature**: `updateInputDevice(request: Prod.UpdateInputDeviceRequest, options?: RequestOptions): ApiPromise<UpdateInputDeviceResponse, Prod.UpdateInputDeviceError>`
- **Wire**: `PUT /prod/inputDevices/{InputDeviceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateInputDeviceResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateInputDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateInputDeviceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputDeviceId` | `path` | `InputDeviceId` | `string` | yes |
| `body` | `body` | — | `ProdInputDevicesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdInputDevicesRequest` | `prodInputDevicesRequestSchema` | `src/models/prod-input-devices-request.ts` |
| `UpdateInputDeviceResponse` | `updateInputDeviceResponseSchema` | `src/models/update-input-device-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### updateInputSecurityGroup

- **Signature**: `updateInputSecurityGroup(request: Prod.UpdateInputSecurityGroupRequest, options?: RequestOptions): ApiPromise<UpdateInputSecurityGroupResponse, Prod.UpdateInputSecurityGroupError>`
- **Wire**: `PUT /prod/inputSecurityGroups/{InputSecurityGroupId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateInputSecurityGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateInputSecurityGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateInputSecurityGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `inputSecurityGroupId` | `path` | `InputSecurityGroupId` | `string` | yes |
| `body` | `body` | — | `ProdInputSecurityGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdInputSecurityGroupsRequest` | `prodInputSecurityGroupsRequestSchema` | `src/models/prod-input-security-groups-request.ts` |
| `UpdateInputSecurityGroupResponse` | `updateInputSecurityGroupResponseSchema` | `src/models/update-input-security-group-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |

### updateMultiplex

- **Signature**: `updateMultiplex(request: Prod.UpdateMultiplexRequest, options?: RequestOptions): ApiPromise<UpdateMultiplexResponse, Prod.UpdateMultiplexError>`
- **Wire**: `PUT /prod/multiplexes/{MultiplexId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMultiplexResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateMultiplexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateMultiplexRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |
| `body` | `body` | — | `ProdMultiplexesRequestUpdateMultiplex` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdMultiplexesRequestUpdateMultiplex` | `prodMultiplexesRequestUpdateMultiplexSchema` | `src/models/prod-multiplexes-request-update-multiplex.ts` |
| `UpdateMultiplexResponse` | `updateMultiplexResponseSchema` | `src/models/update-multiplex-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### updateMultiplexProgram

- **Signature**: `updateMultiplexProgram(request: Prod.UpdateMultiplexProgramRequest, options?: RequestOptions): ApiPromise<UpdateMultiplexProgramResponse, Prod.UpdateMultiplexProgramError>`
- **Wire**: `PUT /prod/multiplexes/{MultiplexId}/programs/{ProgramName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMultiplexProgramResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateMultiplexProgramError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateMultiplexProgramRequest` (3):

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

### updateNetwork

- **Signature**: `updateNetwork(request: Prod.UpdateNetworkRequest, options?: RequestOptions): ApiPromise<UpdateNetworkResponse, Prod.UpdateNetworkError>`
- **Wire**: `PUT /prod/networks/{NetworkId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateNetworkResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateNetworkRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `networkId` | `path` | `NetworkId` | `string` | yes |
| `body` | `body` | — | `ProdNetworksRequestUpdateNetwork` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdNetworksRequestUpdateNetwork` | `prodNetworksRequestUpdateNetworkSchema` | `src/models/prod-networks-request-update-network.ts` |
| `UpdateNetworkResponse` | `updateNetworkResponseSchema` | `src/models/update-network-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateReservation

- **Signature**: `updateReservation(request: Prod.UpdateReservationRequest, options?: RequestOptions): ApiPromise<UpdateReservationResponse, Prod.UpdateReservationError>`
- **Wire**: `PUT /prod/reservations/{ReservationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateReservationResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateReservationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `reservationId` | `path` | `ReservationId` | `string` | yes |
| `body` | `body` | — | `ProdReservationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdReservationsRequest` | `prodReservationsRequestSchema` | `src/models/prod-reservations-request.ts` |
| `UpdateReservationResponse` | `updateReservationResponseSchema` | `src/models/update-reservation-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateSdiSource

- **Signature**: `updateSdiSource(request: Prod.UpdateSdiSourceRequest, options?: RequestOptions): ApiPromise<UpdateSdiSourceResponse, Prod.UpdateSdiSourceError>`
- **Wire**: `PUT /prod/sdiSources/{SdiSourceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSdiSourceResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Prod.UpdateSdiSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prod.UpdateSdiSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sdiSourceId` | `path` | `SdiSourceId` | `string` | yes |
| `body` | `body` | — | `ProdSdiSourcesRequestUpdateSdiSource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdSdiSourcesRequestUpdateSdiSource` | `prodSdiSourcesRequestUpdateSdiSourceSchema` | `src/models/prod-sdi-sources-request-update-sdi-source.ts` |
| `UpdateSdiSourceResponse` | `updateSdiSourceResponseSchema` | `src/models/update-sdi-source-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

