<!-- Generated file — do not edit; regenerated with the SDK. -->

# Alerts — operations

Accessor: `client.alerts` · Source: `src/resources/alerts.ts` · 3 operations · Request and error types: namespace `Alerts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-medialive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAlerts

- **Signature**: `listAlerts(request: Alerts.ListAlertsRequest, options?: RequestOptions): ApiPromise<ListAlertsResponse, Alerts.ListAlertsError>`
- **Wire**: `GET /prod/channels/{ChannelId}/alerts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAlertsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Alerts.ListAlertsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alerts.ListAlertsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelId` | `path` | `ChannelId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `stateFilter` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAlertsResponse` | `listAlertsResponseSchema` | `src/models/list-alerts-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listClusterAlerts

- **Signature**: `listClusterAlerts(request: Alerts.ListClusterAlertsRequest, options?: RequestOptions): ApiPromise<ListClusterAlertsResponse, Alerts.ListClusterAlertsError>`
- **Wire**: `GET /prod/clusters/{ClusterId}/alerts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListClusterAlertsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Alerts.ListClusterAlertsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alerts.ListClusterAlertsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `stateFilter` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListClusterAlertsResponse` | `listClusterAlertsResponseSchema` | `src/models/list-cluster-alerts-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listMultiplexAlerts

- **Signature**: `listMultiplexAlerts(request: Alerts.ListMultiplexAlertsRequest, options?: RequestOptions): ApiPromise<ListMultiplexAlertsResponse, Alerts.ListMultiplexAlertsError>`
- **Wire**: `GET /prod/multiplexes/{MultiplexId}/alerts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMultiplexAlertsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Alerts.ListMultiplexAlertsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alerts.ListMultiplexAlertsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `multiplexId` | `path` | `MultiplexId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `stateFilter` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMultiplexAlertsResponse` | `listMultiplexAlertsResponseSchema` | `src/models/list-multiplex-alerts-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

