<!-- Generated file — do not edit; regenerated with the SDK. -->

# Channelplacementgroups — operations

Accessor: `client.channelplacementgroups` · Source: `src/resources/channelplacementgroups.ts` · 5 operations · Request and error types: namespace `Channelplacementgroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-medialive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createChannelPlacementGroup

- **Signature**: `createChannelPlacementGroup(request: Channelplacementgroups.CreateChannelPlacementGroupRequest, options?: RequestOptions): ApiPromise<CreateChannelPlacementGroupResponse, Channelplacementgroups.CreateChannelPlacementGroupError>`
- **Wire**: `POST /prod/clusters/{ClusterId}/channelplacementgroups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateChannelPlacementGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Channelplacementgroups.CreateChannelPlacementGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Channelplacementgroups.CreateChannelPlacementGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |
| `body` | `body` | — | `ProdClustersChannelplacementgroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdClustersChannelplacementgroupsRequest` | `prodClustersChannelplacementgroupsRequestSchema` | `src/models/prod-clusters-channelplacementgroups-request.ts` |
| `CreateChannelPlacementGroupResponse` | `createChannelPlacementGroupResponseSchema` | `src/models/create-channel-placement-group-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### deleteChannelPlacementGroup

- **Signature**: `deleteChannelPlacementGroup(request: Channelplacementgroups.DeleteChannelPlacementGroupRequest, options?: RequestOptions): ApiPromise<DeleteChannelPlacementGroupResponse, Channelplacementgroups.DeleteChannelPlacementGroupError>`
- **Wire**: `DELETE /prod/clusters/{ClusterId}/channelplacementgroups/{ChannelPlacementGroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteChannelPlacementGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Channelplacementgroups.DeleteChannelPlacementGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Channelplacementgroups.DeleteChannelPlacementGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelPlacementGroupId` | `path` | `ChannelPlacementGroupId` | `string` | yes |
| `clusterId` | `path` | `ClusterId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteChannelPlacementGroupResponse` | `deleteChannelPlacementGroupResponseSchema` | `src/models/delete-channel-placement-group-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeChannelPlacementGroup

- **Signature**: `describeChannelPlacementGroup(request: Channelplacementgroups.DescribeChannelPlacementGroupRequest, options?: RequestOptions): ApiPromise<DescribeChannelPlacementGroupResponse, Channelplacementgroups.DescribeChannelPlacementGroupError>`
- **Wire**: `GET /prod/clusters/{ClusterId}/channelplacementgroups/{ChannelPlacementGroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeChannelPlacementGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Channelplacementgroups.DescribeChannelPlacementGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Channelplacementgroups.DescribeChannelPlacementGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelPlacementGroupId` | `path` | `ChannelPlacementGroupId` | `string` | yes |
| `clusterId` | `path` | `ClusterId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeChannelPlacementGroupResponse` | `describeChannelPlacementGroupResponseSchema` | `src/models/describe-channel-placement-group-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listChannelPlacementGroups

- **Signature**: `listChannelPlacementGroups(request: Channelplacementgroups.ListChannelPlacementGroupsRequest, options?: RequestOptions): ApiPromise<ListChannelPlacementGroupsResponse, Channelplacementgroups.ListChannelPlacementGroupsError>`
- **Wire**: `GET /prod/clusters/{ClusterId}/channelplacementgroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListChannelPlacementGroupsResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Channelplacementgroups.ListChannelPlacementGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Channelplacementgroups.ListChannelPlacementGroupsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListChannelPlacementGroupsResponse` | `listChannelPlacementGroupsResponseSchema` | `src/models/list-channel-placement-groups-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateChannelPlacementGroup

- **Signature**: `updateChannelPlacementGroup(request: Channelplacementgroups.UpdateChannelPlacementGroupRequest, options?: RequestOptions): ApiPromise<UpdateChannelPlacementGroupResponse, Channelplacementgroups.UpdateChannelPlacementGroupError>`
- **Wire**: `PUT /prod/clusters/{ClusterId}/channelplacementgroups/{ChannelPlacementGroupId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateChannelPlacementGroupResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Channelplacementgroups.UpdateChannelPlacementGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Channelplacementgroups.UpdateChannelPlacementGroupRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `channelPlacementGroupId` | `path` | `ChannelPlacementGroupId` | `string` | yes |
| `clusterId` | `path` | `ClusterId` | `string` | yes |
| `body` | `body` | — | `ProdClustersChannelplacementgroupsRequestUpdateChannelPlacementGroup` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdClustersChannelplacementgroupsRequestUpdateChannelPlacementGroup` | `prodClustersChannelplacementgroupsRequestUpdateChannelPlacementGroupSchema` | `src/models/prod-clusters-channelplacementgroups-request-update-channel-placement-group.ts` |
| `UpdateChannelPlacementGroupResponse` | `updateChannelPlacementGroupResponseSchema` | `src/models/update-channel-placement-group-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

