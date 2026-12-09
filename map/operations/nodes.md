<!-- Generated file — do not edit; regenerated with the SDK. -->

# Nodes — operations

Accessor: `client.nodes` · Source: `src/resources/nodes.ts` · 5 operations · Request and error types: namespace `Nodes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-medialive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNode

- **Signature**: `createNode(request: Nodes.CreateNodeRequest, options?: RequestOptions): ApiPromise<CreateNodeResponse, Nodes.CreateNodeError>`
- **Wire**: `POST /prod/clusters/{ClusterId}/nodes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateNodeResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Nodes.CreateNodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Nodes.CreateNodeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |
| `body` | `body` | — | `ProdClustersNodesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdClustersNodesRequest` | `prodClustersNodesRequestSchema` | `src/models/prod-clusters-nodes-request.ts` |
| `CreateNodeResponse` | `createNodeResponseSchema` | `src/models/create-node-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### deleteNode

- **Signature**: `deleteNode(request: Nodes.DeleteNodeRequest, options?: RequestOptions): ApiPromise<DeleteNodeResponse, Nodes.DeleteNodeError>`
- **Wire**: `DELETE /prod/clusters/{ClusterId}/nodes/{NodeId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteNodeResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Nodes.DeleteNodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Nodes.DeleteNodeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |
| `nodeId` | `path` | `NodeId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteNodeResponse` | `deleteNodeResponseSchema` | `src/models/delete-node-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeNode

- **Signature**: `describeNode(request: Nodes.DescribeNodeRequest, options?: RequestOptions): ApiPromise<DescribeNodeResponse, Nodes.DescribeNodeError>`
- **Wire**: `GET /prod/clusters/{ClusterId}/nodes/{NodeId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeNodeResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Nodes.DescribeNodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Nodes.DescribeNodeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |
| `nodeId` | `path` | `NodeId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeNodeResponse` | `describeNodeResponseSchema` | `src/models/describe-node-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listNodes

- **Signature**: `listNodes(request: Nodes.ListNodesRequest, options?: RequestOptions): ApiPromise<ListNodesResponse, Nodes.ListNodesError>`
- **Wire**: `GET /prod/clusters/{ClusterId}/nodes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListNodesResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Nodes.ListNodesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Nodes.ListNodesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListNodesResponse` | `listNodesResponseSchema` | `src/models/list-nodes-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateNode

- **Signature**: `updateNode(request: Nodes.UpdateNodeRequest, options?: RequestOptions): ApiPromise<UpdateNodeResponse, Nodes.UpdateNodeError>`
- **Wire**: `PUT /prod/clusters/{ClusterId}/nodes/{NodeId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateNodeResponse`
- **Error**: `AmazonMedialiveError` with `kind: "api"`, an instance of `Nodes.UpdateNodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badGatewayException"` [502] `BadGatewayException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"gatewayTimeoutException"` [504] `GatewayTimeoutException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Nodes.UpdateNodeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clusterId` | `path` | `ClusterId` | `string` | yes |
| `nodeId` | `path` | `NodeId` | `string` | yes |
| `body` | `body` | — | `ProdClustersNodesRequestUpdateNode` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProdClustersNodesRequestUpdateNode` | `prodClustersNodesRequestUpdateNodeSchema` | `src/models/prod-clusters-nodes-request-update-node.ts` |
| `UpdateNodeResponse` | `updateNodeResponseSchema` | `src/models/update-node-response.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GatewayTimeoutException` | `gatewayTimeoutExceptionSchema` | `src/models/gateway-timeout-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

