# Reference

> Source: [AmazonMedialiveClient](src/client.ts)

## Alerts

> Source: [Alerts](src/resources/alerts.ts)

<details>
<summary><code>listAlerts(request: Alerts.ListAlertsRequest, options?: RequestOptions): ApiPromise&lt;ListAlertsResponse, Alerts.ListAlertsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the alerts for a channel with optional filtering based on alert state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.alerts.listAlerts({ channelId: "some example string" });
  // TODO: Handle 'response' of type ListAlertsResponse
} catch (err) {
  // TODO: Handle 'err' of type Alerts.ListAlertsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alerts.listAlerts({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAlertsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | The unique ID of the channel |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return |
| <code>nextToken?</code> | <code>string</code> | The next pagination token |
| <code>stateFilter?</code> | <code>string</code> | Specifies the set of alerts to return based on their state. SET - Return only alerts with SET state. CLEARED - Return only alerts with CLEARED state. ALL - Return all alerts. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alerts.listAlerts(request)`

- **OnSuccess**: <code>[ListAlertsResponse](src/models/list-alerts-response.ts)</code>
- **OnError**: throws <code>[Alerts.ListAlertsError](src/resources/alerts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alerts.listAlerts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAlertsResponse, Alerts.ListAlertsError&gt;</code>, with `result.value` of type <code>[ListAlertsResponse](src/models/list-alerts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClusterAlerts(request: Alerts.ListClusterAlertsRequest, options?: RequestOptions): ApiPromise&lt;ListClusterAlertsResponse, Alerts.ListClusterAlertsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the alerts for a cluster with optional filtering based on alert state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.alerts.listClusterAlerts({ clusterId: "some example string" });
  // TODO: Handle 'response' of type ListClusterAlertsResponse
} catch (err) {
  // TODO: Handle 'err' of type Alerts.ListClusterAlertsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alerts.listClusterAlerts({ clusterId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListClusterAlertsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The unique ID of the cluster |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return |
| <code>nextToken?</code> | <code>string</code> | The next pagination token |
| <code>stateFilter?</code> | <code>string</code> | Specifies the set of alerts to return based on their state. SET - Return only alerts with SET state. CLEARED - Return only alerts with CLEARED state. ALL - Return all alerts. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alerts.listClusterAlerts(request)`

- **OnSuccess**: <code>[ListClusterAlertsResponse](src/models/list-cluster-alerts-response.ts)</code>
- **OnError**: throws <code>[Alerts.ListClusterAlertsError](src/resources/alerts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alerts.listClusterAlerts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListClusterAlertsResponse, Alerts.ListClusterAlertsError&gt;</code>, with `result.value` of type <code>[ListClusterAlertsResponse](src/models/list-cluster-alerts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMultiplexAlerts(request: Alerts.ListMultiplexAlertsRequest, options?: RequestOptions): ApiPromise&lt;ListMultiplexAlertsResponse, Alerts.ListMultiplexAlertsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the alerts for a multiplex with optional filtering based on alert state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.alerts.listMultiplexAlerts({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type ListMultiplexAlertsResponse
} catch (err) {
  // TODO: Handle 'err' of type Alerts.ListMultiplexAlertsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alerts.listMultiplexAlerts({ multiplexId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMultiplexAlertsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The unique ID of the multiplex |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return |
| <code>nextToken?</code> | <code>string</code> | The next pagination token |
| <code>stateFilter?</code> | <code>string</code> | Specifies the set of alerts to return based on their state. SET - Return only alerts with SET state. CLEARED - Return only alerts with CLEARED state. ALL - Return all alerts. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alerts.listMultiplexAlerts(request)`

- **OnSuccess**: <code>[ListMultiplexAlertsResponse](src/models/list-multiplex-alerts-response.ts)</code>
- **OnError**: throws <code>[Alerts.ListMultiplexAlertsError](src/resources/alerts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alerts.listMultiplexAlerts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMultiplexAlertsResponse, Alerts.ListMultiplexAlertsError&gt;</code>, with `result.value` of type <code>[ListMultiplexAlertsResponse](src/models/list-multiplex-alerts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Channelplacementgroups

> Source: [Channelplacementgroups](src/resources/channelplacementgroups.ts)

<details>
<summary><code>createChannelPlacementGroup(request: Channelplacementgroups.CreateChannelPlacementGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateChannelPlacementGroupResponse, Channelplacementgroups.CreateChannelPlacementGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a ChannelPlacementGroup in the specified Cluster. As part of the create operation, you specify the Nodes to attach the group to.After you create a ChannelPlacementGroup, you add Channels to the group (you do this by modifying the Channels to add them to a specific group). You now have an association of Channels to ChannelPlacementGroup, and ChannelPlacementGroup to Nodes. This association means that all the Channels in the group are able to run on any of the Nodes associated with the group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.channelplacementgroups.createChannelPlacementGroup({
    clusterId: "some example string",
  });
  // TODO: Handle 'response' of type CreateChannelPlacementGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Channelplacementgroups.CreateChannelPlacementGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.channelplacementgroups
  .createChannelPlacementGroup({ clusterId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateChannelPlacementGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster. |
| <code>body?</code> | <code>[ProdClustersChannelplacementgroupsRequest](src/models/prod-clusters-channelplacementgroups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.channelplacementgroups.createChannelPlacementGroup(request)`

- **OnSuccess**: <code>[CreateChannelPlacementGroupResponse](src/models/create-channel-placement-group-response.ts)</code>
- **OnError**: throws <code>[Channelplacementgroups.CreateChannelPlacementGroupError](src/resources/channelplacementgroups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.channelplacementgroups.createChannelPlacementGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateChannelPlacementGroupResponse, Channelplacementgroups.CreateChannelPlacementGroupError&gt;</code>, with `result.value` of type <code>[CreateChannelPlacementGroupResponse](src/models/create-channel-placement-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteChannelPlacementGroup(request: Channelplacementgroups.DeleteChannelPlacementGroupRequest, options?: RequestOptions): ApiPromise&lt;DeleteChannelPlacementGroupResponse, Channelplacementgroups.DeleteChannelPlacementGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete the specified ChannelPlacementGroup that exists in the specified Cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.channelplacementgroups.deleteChannelPlacementGroup({
    channelPlacementGroupId: "some example string",
    clusterId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteChannelPlacementGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Channelplacementgroups.DeleteChannelPlacementGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.channelplacementgroups
  .deleteChannelPlacementGroup({
    channelPlacementGroupId: "some example string",
    clusterId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteChannelPlacementGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelPlacementGroupId</code> | <code>string</code> | The ID of the channel placement group. |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.channelplacementgroups.deleteChannelPlacementGroup(request)`

- **OnSuccess**: <code>[DeleteChannelPlacementGroupResponse](src/models/delete-channel-placement-group-response.ts)</code>
- **OnError**: throws <code>[Channelplacementgroups.DeleteChannelPlacementGroupError](src/resources/channelplacementgroups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.channelplacementgroups.deleteChannelPlacementGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteChannelPlacementGroupResponse, Channelplacementgroups.DeleteChannelPlacementGroupError&gt;</code>, with `result.value` of type <code>[DeleteChannelPlacementGroupResponse](src/models/delete-channel-placement-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeChannelPlacementGroup(request: Channelplacementgroups.DescribeChannelPlacementGroupRequest, options?: RequestOptions): ApiPromise&lt;DescribeChannelPlacementGroupResponse, Channelplacementgroups.DescribeChannelPlacementGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get details about a ChannelPlacementGroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.channelplacementgroups.describeChannelPlacementGroup({
    channelPlacementGroupId: "some example string",
    clusterId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeChannelPlacementGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Channelplacementgroups.DescribeChannelPlacementGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.channelplacementgroups
  .describeChannelPlacementGroup({
    channelPlacementGroupId: "some example string",
    clusterId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeChannelPlacementGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelPlacementGroupId</code> | <code>string</code> | The ID of the channel placement group. |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.channelplacementgroups.describeChannelPlacementGroup(request)`

- **OnSuccess**: <code>[DescribeChannelPlacementGroupResponse](src/models/describe-channel-placement-group-response.ts)</code>
- **OnError**: throws <code>[Channelplacementgroups.DescribeChannelPlacementGroupError](src/resources/channelplacementgroups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.channelplacementgroups.describeChannelPlacementGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeChannelPlacementGroupResponse, Channelplacementgroups.DescribeChannelPlacementGroupError&gt;</code>, with `result.value` of type <code>[DescribeChannelPlacementGroupResponse](src/models/describe-channel-placement-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listChannelPlacementGroups(request: Channelplacementgroups.ListChannelPlacementGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListChannelPlacementGroupsResponse, Channelplacementgroups.ListChannelPlacementGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the list of ChannelPlacementGroups in the specified Cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.channelplacementgroups.listChannelPlacementGroups({
    clusterId: "some example string",
  });
  // TODO: Handle 'response' of type ListChannelPlacementGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Channelplacementgroups.ListChannelPlacementGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.channelplacementgroups
  .listChannelPlacementGroups({ clusterId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListChannelPlacementGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.channelplacementgroups.listChannelPlacementGroups(request)`

- **OnSuccess**: <code>[ListChannelPlacementGroupsResponse](src/models/list-channel-placement-groups-response.ts)</code>
- **OnError**: throws <code>[Channelplacementgroups.ListChannelPlacementGroupsError](src/resources/channelplacementgroups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.channelplacementgroups.listChannelPlacementGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListChannelPlacementGroupsResponse, Channelplacementgroups.ListChannelPlacementGroupsError&gt;</code>, with `result.value` of type <code>[ListChannelPlacementGroupsResponse](src/models/list-channel-placement-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateChannelPlacementGroup(request: Channelplacementgroups.UpdateChannelPlacementGroupRequest, options?: RequestOptions): ApiPromise&lt;UpdateChannelPlacementGroupResponse, Channelplacementgroups.UpdateChannelPlacementGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Change the settings for a ChannelPlacementGroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.channelplacementgroups.updateChannelPlacementGroup({
    channelPlacementGroupId: "some example string",
    clusterId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateChannelPlacementGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Channelplacementgroups.UpdateChannelPlacementGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.channelplacementgroups
  .updateChannelPlacementGroup({
    channelPlacementGroupId: "some example string",
    clusterId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateChannelPlacementGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelPlacementGroupId</code> | <code>string</code> | The ID of the channel placement group. |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster. |
| <code>body?</code> | <code>[ProdClustersChannelplacementgroupsRequestUpdateChannelPlacementGroup](src/models/prod-clusters-channelplacementgroups-request-update-channel-placement-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.channelplacementgroups.updateChannelPlacementGroup(request)`

- **OnSuccess**: <code>[UpdateChannelPlacementGroupResponse](src/models/update-channel-placement-group-response.ts)</code>
- **OnError**: throws <code>[Channelplacementgroups.UpdateChannelPlacementGroupError](src/resources/channelplacementgroups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.channelplacementgroups.updateChannelPlacementGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateChannelPlacementGroupResponse, Channelplacementgroups.UpdateChannelPlacementGroupError&gt;</code>, with `result.value` of type <code>[UpdateChannelPlacementGroupResponse](src/models/update-channel-placement-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Nodes

> Source: [Nodes](src/resources/nodes.ts)

<details>
<summary><code>createNode(request: Nodes.CreateNodeRequest, options?: RequestOptions): ApiPromise&lt;CreateNodeResponse, Nodes.CreateNodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Node in the specified Cluster. You can also create Nodes using the CreateNodeRegistrationScript. Note that you can't move a Node to another Cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.nodes.createNode({ clusterId: "some example string" });
  // TODO: Handle 'response' of type CreateNodeResponse
} catch (err) {
  // TODO: Handle 'err' of type Nodes.CreateNodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.nodes.createNode({ clusterId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateNodeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster. |
| <code>body?</code> | <code>[ProdClustersNodesRequest](src/models/prod-clusters-nodes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.nodes.createNode(request)`

- **OnSuccess**: <code>[CreateNodeResponse](src/models/create-node-response.ts)</code>
- **OnError**: throws <code>[Nodes.CreateNodeError](src/resources/nodes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.nodes.createNode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateNodeResponse, Nodes.CreateNodeError&gt;</code>, with `result.value` of type <code>[CreateNodeResponse](src/models/create-node-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteNode(request: Nodes.DeleteNodeRequest, options?: RequestOptions): ApiPromise&lt;DeleteNodeResponse, Nodes.DeleteNodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Node. The Node must be IDLE.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.nodes.deleteNode({
    clusterId: "some example string",
    nodeId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteNodeResponse
} catch (err) {
  // TODO: Handle 'err' of type Nodes.DeleteNodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.nodes
  .deleteNode({ clusterId: "some example string", nodeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteNodeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster |
| <code>nodeId</code> | <code>string</code> | The ID of the node. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.nodes.deleteNode(request)`

- **OnSuccess**: <code>[DeleteNodeResponse](src/models/delete-node-response.ts)</code>
- **OnError**: throws <code>[Nodes.DeleteNodeError](src/resources/nodes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.nodes.deleteNode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteNodeResponse, Nodes.DeleteNodeError&gt;</code>, with `result.value` of type <code>[DeleteNodeResponse](src/models/delete-node-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeNode(request: Nodes.DescribeNodeRequest, options?: RequestOptions): ApiPromise&lt;DescribeNodeResponse, Nodes.DescribeNodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get details about a Node in the specified Cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.nodes.describeNode({
    clusterId: "some example string",
    nodeId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeNodeResponse
} catch (err) {
  // TODO: Handle 'err' of type Nodes.DescribeNodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.nodes
  .describeNode({ clusterId: "some example string", nodeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeNodeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster |
| <code>nodeId</code> | <code>string</code> | The ID of the node. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.nodes.describeNode(request)`

- **OnSuccess**: <code>[DescribeNodeResponse](src/models/describe-node-response.ts)</code>
- **OnError**: throws <code>[Nodes.DescribeNodeError](src/resources/nodes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.nodes.describeNode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeNodeResponse, Nodes.DescribeNodeError&gt;</code>, with `result.value` of type <code>[DescribeNodeResponse](src/models/describe-node-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNodes(request: Nodes.ListNodesRequest, options?: RequestOptions): ApiPromise&lt;ListNodesResponse, Nodes.ListNodesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the list of Nodes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.nodes.listNodes({ clusterId: "some example string" });
  // TODO: Handle 'response' of type ListNodesResponse
} catch (err) {
  // TODO: Handle 'err' of type Nodes.ListNodesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.nodes.listNodes({ clusterId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNodesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.nodes.listNodes(request)`

- **OnSuccess**: <code>[ListNodesResponse](src/models/list-nodes-response.ts)</code>
- **OnError**: throws <code>[Nodes.ListNodesError](src/resources/nodes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.nodes.listNodes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNodesResponse, Nodes.ListNodesError&gt;</code>, with `result.value` of type <code>[ListNodesResponse](src/models/list-nodes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNode(request: Nodes.UpdateNodeRequest, options?: RequestOptions): ApiPromise&lt;UpdateNodeResponse, Nodes.UpdateNodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Change the settings for a Node.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.nodes.updateNode({
    clusterId: "some example string",
    nodeId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateNodeResponse
} catch (err) {
  // TODO: Handle 'err' of type Nodes.UpdateNodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.nodes
  .updateNode({ clusterId: "some example string", nodeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateNodeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster |
| <code>nodeId</code> | <code>string</code> | The ID of the node. |
| <code>body?</code> | <code>[ProdClustersNodesRequestUpdateNode](src/models/prod-clusters-nodes-request-update-node.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.nodes.updateNode(request)`

- **OnSuccess**: <code>[UpdateNodeResponse](src/models/update-node-response.ts)</code>
- **OnError**: throws <code>[Nodes.UpdateNodeError](src/resources/nodes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.nodes.updateNode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateNodeResponse, Nodes.UpdateNodeError&gt;</code>, with `result.value` of type <code>[UpdateNodeResponse](src/models/update-node-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>acceptInputDeviceTransfer(request: Operations.AcceptInputDeviceTransferRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.AcceptInputDeviceTransferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accept an incoming input device transfer. The ownership of the device will transfer to your AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.acceptInputDeviceTransfer({
    inputDeviceId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.AcceptInputDeviceTransferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .acceptInputDeviceTransfer({ inputDeviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to accept. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.acceptInputDeviceTransfer(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.AcceptInputDeviceTransferError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.acceptInputDeviceTransfer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.AcceptInputDeviceTransferError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelInputDeviceTransfer(request: Operations.CancelInputDeviceTransferRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.CancelInputDeviceTransferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancel an input device transfer that you have requested.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.cancelInputDeviceTransfer({
    inputDeviceId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.CancelInputDeviceTransferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .cancelInputDeviceTransfer({ inputDeviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to cancel. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.cancelInputDeviceTransfer(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.CancelInputDeviceTransferError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.cancelInputDeviceTransfer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.CancelInputDeviceTransferError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createNodeRegistrationScript(request: Operations.CreateNodeRegistrationScriptRequest, options?: RequestOptions): ApiPromise&lt;CreateNodeRegistrationScriptResponse, Operations.CreateNodeRegistrationScriptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create the Register Node script for all the nodes intended for a specific Cluster. You will then run the script on each hardware unit that is intended for that Cluster. The script creates a Node in the specified Cluster. It then binds the Node to this hardware unit, and activates the node hardware for use with MediaLive Anywhere.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createNodeRegistrationScript({ clusterId: "some example string" });
  // TODO: Handle 'response' of type CreateNodeRegistrationScriptResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateNodeRegistrationScriptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createNodeRegistrationScript({ clusterId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateNodeRegistrationScriptResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster |
| <code>body?</code> | <code>[ProdClustersNodeRegistrationScriptRequest](src/models/prod-clusters-node-registration-script-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createNodeRegistrationScript(request)`

- **OnSuccess**: <code>[CreateNodeRegistrationScriptResponse](src/models/create-node-registration-script-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateNodeRegistrationScriptError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createNodeRegistrationScript(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateNodeRegistrationScriptResponse, Operations.CreateNodeRegistrationScriptError&gt;</code>, with `result.value` of type <code>[CreateNodeRegistrationScriptResponse](src/models/create-node-registration-script-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPartnerInput(request: Operations.CreatePartnerInputRequest, options?: RequestOptions): ApiPromise&lt;CreatePartnerInputResponse, Operations.CreatePartnerInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a partner input

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createPartnerInput({ inputId: "some example string" });
  // TODO: Handle 'response' of type CreatePartnerInputResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreatePartnerInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createPartnerInput({ inputId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePartnerInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputId</code> | <code>string</code> | Unique ID of the input. |
| <code>body?</code> | <code>[ProdInputsPartnersRequest](src/models/prod-inputs-partners-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createPartnerInput(request)`

- **OnSuccess**: <code>[CreatePartnerInputResponse](src/models/create-partner-input-response.ts)</code>
- **OnError**: throws <code>[Operations.CreatePartnerInputError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createPartnerInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePartnerInputResponse, Operations.CreatePartnerInputError&gt;</code>, with `result.value` of type <code>[CreatePartnerInputResponse](src/models/create-partner-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInputDeviceThumbnail(request: Operations.DescribeInputDeviceThumbnailRequest, options?: RequestOptions): ApiPromise&lt;DescribeInputDeviceThumbnailResponse, Operations.DescribeInputDeviceThumbnailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest thumbnail data for the input device.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeInputDeviceThumbnail({
    inputDeviceId: "some example string",
    accept: Accept.ImageJpeg,
  });
  // TODO: Handle 'response' of type DescribeInputDeviceThumbnailResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeInputDeviceThumbnailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeInputDeviceThumbnail({ inputDeviceId: "some example string", accept: Accept.ImageJpeg })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeInputDeviceThumbnailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of this input device. For example, hd-123456789abcdef. |
| <code>accept</code> | <code>[Accept](src/models/accept.ts)</code> | The HTTP Accept header. Indicates the requested type for the thumbnail. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeInputDeviceThumbnail(request)`

- **OnSuccess**: <code>[DescribeInputDeviceThumbnailResponse](src/models/describe-input-device-thumbnail-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeInputDeviceThumbnailError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeInputDeviceThumbnail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeInputDeviceThumbnailResponse, Operations.DescribeInputDeviceThumbnailError&gt;</code>, with `result.value` of type <code>[DescribeInputDeviceThumbnailResponse](src/models/describe-input-device-thumbnail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeThumbnails(request: Operations.DescribeThumbnailsRequest, options?: RequestOptions): ApiPromise&lt;DescribeThumbnailsResponse, Operations.DescribeThumbnailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describe the latest thumbnails data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeThumbnails({
    channelId: "some example string",
    pipelineId: "some example string",
    thumbnailType: "some example string",
  });
  // TODO: Handle 'response' of type DescribeThumbnailsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeThumbnailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeThumbnails({
    channelId: "some example string",
    pipelineId: "some example string",
    thumbnailType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeThumbnailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | Unique ID of the channel |
| <code>pipelineId</code> | <code>string</code> | Pipeline ID ("0" or "1") |
| <code>thumbnailType</code> | <code>string</code> | thumbnail type |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeThumbnails(request)`

- **OnSuccess**: <code>[DescribeThumbnailsResponse](src/models/describe-thumbnails-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeThumbnailsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeThumbnails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeThumbnailsResponse, Operations.DescribeThumbnailsError&gt;</code>, with `result.value` of type <code>[DescribeThumbnailsResponse](src/models/describe-thumbnails-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>purchaseOffering(request: Operations.PurchaseOfferingRequest, options?: RequestOptions): ApiPromise&lt;PurchaseOfferingResponse, Operations.PurchaseOfferingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Purchase an offering and create a reservation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.purchaseOffering({ offeringId: "some example string" });
  // TODO: Handle 'response' of type PurchaseOfferingResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.PurchaseOfferingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.purchaseOffering({ offeringId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PurchaseOfferingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offeringId</code> | <code>string</code> | Offering to purchase, e.g. '87654321' |
| <code>body?</code> | <code>[ProdOfferingsPurchaseRequest](src/models/prod-offerings-purchase-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.purchaseOffering(request)`

- **OnSuccess**: <code>[PurchaseOfferingResponse](src/models/purchase-offering-response.ts)</code>
- **OnError**: throws <code>[Operations.PurchaseOfferingError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.purchaseOffering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PurchaseOfferingResponse, Operations.PurchaseOfferingError&gt;</code>, with `result.value` of type <code>[PurchaseOfferingResponse](src/models/purchase-offering-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootInputDevice(request: Operations.RebootInputDeviceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.RebootInputDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Send a reboot command to the specified input device. The device will begin rebooting within a few seconds of sending the command. When the reboot is complete, the device’s connection status will change to connected.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.rebootInputDevice({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.RebootInputDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rebootInputDevice({ inputDeviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to reboot. For example, hd-123456789abcdef. |
| <code>body?</code> | <code>[ProdInputDevicesRebootRequest](src/models/prod-input-devices-reboot-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rebootInputDevice(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.RebootInputDeviceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rebootInputDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.RebootInputDeviceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectInputDeviceTransfer(request: Operations.RejectInputDeviceTransferRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.RejectInputDeviceTransferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reject the transfer of the specified input device to your AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.rejectInputDeviceTransfer({
    inputDeviceId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.RejectInputDeviceTransferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rejectInputDeviceTransfer({ inputDeviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to reject. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rejectInputDeviceTransfer(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.RejectInputDeviceTransferError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rejectInputDeviceTransfer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.RejectInputDeviceTransferError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restartChannelPipelines(request: Operations.RestartChannelPipelinesRequest, options?: RequestOptions): ApiPromise&lt;RestartChannelPipelinesResponse, Operations.RestartChannelPipelinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restart pipelines in one channel that is currently running.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.restartChannelPipelines({ channelId: "some example string" });
  // TODO: Handle 'response' of type RestartChannelPipelinesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RestartChannelPipelinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .restartChannelPipelines({ channelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestartChannelPipelinesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | ID of channel |
| <code>body?</code> | <code>[ProdChannelsRestartChannelPipelinesRequest](src/models/prod-channels-restart-channel-pipelines-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.restartChannelPipelines(request)`

- **OnSuccess**: <code>[RestartChannelPipelinesResponse](src/models/restart-channel-pipelines-response.ts)</code>
- **OnError**: throws <code>[Operations.RestartChannelPipelinesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.restartChannelPipelines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestartChannelPipelinesResponse, Operations.RestartChannelPipelinesError&gt;</code>, with `result.value` of type <code>[RestartChannelPipelinesResponse](src/models/restart-channel-pipelines-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDeleteMonitorDeployment(request: Operations.StartDeleteMonitorDeploymentRequest, options?: RequestOptions): ApiPromise&lt;StartDeleteMonitorDeploymentResponse, Operations.StartDeleteMonitorDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a deployment to delete the monitor of the specified signal map.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startDeleteMonitorDeployment({
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type StartDeleteMonitorDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartDeleteMonitorDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startDeleteMonitorDeployment({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDeleteMonitorDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A signal map's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startDeleteMonitorDeployment(request)`

- **OnSuccess**: <code>[StartDeleteMonitorDeploymentResponse](src/models/start-delete-monitor-deployment-response.ts)</code>
- **OnError**: throws <code>[Operations.StartDeleteMonitorDeploymentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startDeleteMonitorDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDeleteMonitorDeploymentResponse, Operations.StartDeleteMonitorDeploymentError&gt;</code>, with `result.value` of type <code>[StartDeleteMonitorDeploymentResponse](src/models/start-delete-monitor-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startInputDeviceMaintenanceWindow(request: Operations.StartInputDeviceMaintenanceWindowRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.StartInputDeviceMaintenanceWindowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start a maintenance window for the specified input device. Starting a maintenance window will give the device up to two hours to install software. If the device was streaming prior to the maintenance, it will resume streaming when the software is fully installed. Devices automatically install updates while they are powered on and their MediaLive channels are stopped. A maintenance window allows you to update a device without having to stop MediaLive channels that use the device. The device must remain powered on and connected to the internet for the duration of the maintenance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startInputDeviceMaintenanceWindow({
    inputDeviceId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartInputDeviceMaintenanceWindowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startInputDeviceMaintenanceWindow({ inputDeviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to start a maintenance window for. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startInputDeviceMaintenanceWindow(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.StartInputDeviceMaintenanceWindowError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startInputDeviceMaintenanceWindow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.StartInputDeviceMaintenanceWindowError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMonitorDeployment(request: Operations.StartMonitorDeploymentRequest, options?: RequestOptions): ApiPromise&lt;StartMonitorDeploymentResponse, Operations.StartMonitorDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a deployment to deploy the latest monitor of the specified signal map.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startMonitorDeployment({ identifier: "some example string" });
  // TODO: Handle 'response' of type StartMonitorDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartMonitorDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startMonitorDeployment({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartMonitorDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A signal map's identifier. Can be either be its id or current name. |
| <code>body?</code> | <code>[ProdSignalMapsMonitorDeploymentRequest](src/models/prod-signal-maps-monitor-deployment-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startMonitorDeployment(request)`

- **OnSuccess**: <code>[StartMonitorDeploymentResponse](src/models/start-monitor-deployment-response.ts)</code>
- **OnError**: throws <code>[Operations.StartMonitorDeploymentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startMonitorDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartMonitorDeploymentResponse, Operations.StartMonitorDeploymentError&gt;</code>, with `result.value` of type <code>[StartMonitorDeploymentResponse](src/models/start-monitor-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>transferInputDevice(request: Operations.TransferInputDeviceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.TransferInputDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start an input device transfer to another AWS account. After you make the request, the other account must accept or reject the transfer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.transferInputDevice({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.TransferInputDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .transferInputDevice({ inputDeviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of this input device. For example, hd-123456789abcdef. |
| <code>body?</code> | <code>[ProdInputDevicesTransferRequest](src/models/prod-input-devices-transfer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.transferInputDevice(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.TransferInputDeviceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.transferInputDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.TransferInputDeviceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateChannelClass(request: Operations.UpdateChannelClassRequest, options?: RequestOptions): ApiPromise&lt;UpdateChannelClassResponse, Operations.UpdateChannelClassError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the class of the channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateChannelClass({ channelId: "some example string" });
  // TODO: Handle 'response' of type UpdateChannelClassResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateChannelClassError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateChannelClass({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateChannelClassResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | Channel Id of the channel whose class should be updated. |
| <code>body?</code> | <code>[ProdChannelsChannelClassRequest](src/models/prod-channels-channel-class-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateChannelClass(request)`

- **OnSuccess**: <code>[UpdateChannelClassResponse](src/models/update-channel-class-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateChannelClassError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateChannelClass(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateChannelClassResponse, Operations.UpdateChannelClassError&gt;</code>, with `result.value` of type <code>[UpdateChannelClassResponse](src/models/update-channel-class-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNodeState(request: Operations.UpdateNodeStateRequest, options?: RequestOptions): ApiPromise&lt;UpdateNodeStateResponse, Operations.UpdateNodeStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update the state of a node.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateNodeState({
    clusterId: "some example string",
    nodeId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateNodeStateResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateNodeStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateNodeState({ clusterId: "some example string", nodeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateNodeStateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster |
| <code>nodeId</code> | <code>string</code> | The ID of the node. |
| <code>body?</code> | <code>[ProdClustersNodesStateRequest](src/models/prod-clusters-nodes-state-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateNodeState(request)`

- **OnSuccess**: <code>[UpdateNodeStateResponse](src/models/update-node-state-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateNodeStateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateNodeState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateNodeStateResponse, Operations.UpdateNodeStateError&gt;</code>, with `result.value` of type <code>[UpdateNodeStateResponse](src/models/update-node-state-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Prod

> Source: [Prod](src/resources/prod.ts)

<details>
<summary><code>acceptInputDeviceTransfer2(request: Prod.AcceptInputDeviceTransfer2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Prod.AcceptInputDeviceTransfer2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accept an incoming input device transfer. The ownership of the device will transfer to your AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.acceptInputDeviceTransfer2({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Prod.AcceptInputDeviceTransfer2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .acceptInputDeviceTransfer2({ inputDeviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to accept. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.acceptInputDeviceTransfer2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Prod.AcceptInputDeviceTransfer2Error](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.acceptInputDeviceTransfer2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Prod.AcceptInputDeviceTransfer2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDelete(request?: Prod.BatchDeleteRequest, options?: RequestOptions): ApiPromise&lt;BatchDeleteResponse, Prod.BatchDeleteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts delete of resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.batchDelete();
  // TODO: Handle 'response' of type BatchDeleteResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.BatchDeleteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.batchDelete().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDeleteResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdBatchDeleteRequest](src/models/prod-batch-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.batchDelete(request)`

- **OnSuccess**: <code>[BatchDeleteResponse](src/models/batch-delete-response.ts)</code>
- **OnError**: throws <code>[Prod.BatchDeleteError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.batchDelete(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDeleteResponse, Prod.BatchDeleteError&gt;</code>, with `result.value` of type <code>[BatchDeleteResponse](src/models/batch-delete-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchStart(request?: Prod.BatchStartRequest, options?: RequestOptions): ApiPromise&lt;BatchStartResponse, Prod.BatchStartError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts existing resources

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.batchStart();
  // TODO: Handle 'response' of type BatchStartResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.BatchStartError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.batchStart().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchStartResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdBatchStartRequest](src/models/prod-batch-start-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.batchStart(request)`

- **OnSuccess**: <code>[BatchStartResponse](src/models/batch-start-response.ts)</code>
- **OnError**: throws <code>[Prod.BatchStartError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.batchStart(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchStartResponse, Prod.BatchStartError&gt;</code>, with `result.value` of type <code>[BatchStartResponse](src/models/batch-start-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchStop(request?: Prod.BatchStopRequest, options?: RequestOptions): ApiPromise&lt;BatchStopResponse, Prod.BatchStopError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops running resources

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.batchStop();
  // TODO: Handle 'response' of type BatchStopResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.BatchStopError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.batchStop().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchStopResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdBatchStopRequest](src/models/prod-batch-stop-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.batchStop(request)`

- **OnSuccess**: <code>[BatchStopResponse](src/models/batch-stop-response.ts)</code>
- **OnError**: throws <code>[Prod.BatchStopError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.batchStop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchStopResponse, Prod.BatchStopError&gt;</code>, with `result.value` of type <code>[BatchStopResponse](src/models/batch-stop-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchUpdateSchedule(request: Prod.BatchUpdateScheduleRequest, options?: RequestOptions): ApiPromise&lt;BatchUpdateScheduleResponse, Prod.BatchUpdateScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a channel schedule

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.batchUpdateSchedule({ channelId: "some example string" });
  // TODO: Handle 'response' of type BatchUpdateScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.BatchUpdateScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.batchUpdateSchedule({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchUpdateScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | Id of the channel whose schedule is being updated. |
| <code>body?</code> | <code>[ProdChannelsScheduleRequest](src/models/prod-channels-schedule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.batchUpdateSchedule(request)`

- **OnSuccess**: <code>[BatchUpdateScheduleResponse](src/models/batch-update-schedule-response.ts)</code>
- **OnError**: throws <code>[Prod.BatchUpdateScheduleError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.batchUpdateSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchUpdateScheduleResponse, Prod.BatchUpdateScheduleError&gt;</code>, with `result.value` of type <code>[BatchUpdateScheduleResponse](src/models/batch-update-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelInputDeviceTransfer2(request: Prod.CancelInputDeviceTransfer2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Prod.CancelInputDeviceTransfer2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancel an input device transfer that you have requested.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.cancelInputDeviceTransfer2({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Prod.CancelInputDeviceTransfer2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .cancelInputDeviceTransfer2({ inputDeviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to cancel. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.cancelInputDeviceTransfer2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Prod.CancelInputDeviceTransfer2Error](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.cancelInputDeviceTransfer2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Prod.CancelInputDeviceTransfer2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>claimDevice(request?: Prod.ClaimDeviceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Prod.ClaimDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Send a request to claim an AWS Elemental device that you have purchased from a third-party vendor. After the request succeeds, you will own the device.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.claimDevice();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Prod.ClaimDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.claimDevice().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdClaimDeviceRequest](src/models/prod-claim-device-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.claimDevice(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Prod.ClaimDeviceError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.claimDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Prod.ClaimDeviceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createChannel(request?: Prod.CreateChannelRequest, options?: RequestOptions): ApiPromise&lt;CreateChannelResponse, Prod.CreateChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new channel

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createChannel();
  // TODO: Handle 'response' of type CreateChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createChannel().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdChannelsRequest](src/models/prod-channels-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createChannel(request)`

- **OnSuccess**: <code>[CreateChannelResponse](src/models/create-channel-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateChannelError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateChannelResponse, Prod.CreateChannelError&gt;</code>, with `result.value` of type <code>[CreateChannelResponse](src/models/create-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCloudWatchAlarmTemplate(request?: Prod.CreateCloudWatchAlarmTemplateRequest, options?: RequestOptions): ApiPromise&lt;CreateCloudWatchAlarmTemplateResponse, Prod.CreateCloudWatchAlarmTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a cloudwatch alarm template to dynamically generate cloudwatch metric alarms on targeted resource types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createCloudWatchAlarmTemplate();
  // TODO: Handle 'response' of type CreateCloudWatchAlarmTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateCloudWatchAlarmTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createCloudWatchAlarmTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCloudWatchAlarmTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdCloudwatchAlarmTemplatesRequest](src/models/prod-cloudwatch-alarm-templates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createCloudWatchAlarmTemplate(request)`

- **OnSuccess**: <code>[CreateCloudWatchAlarmTemplateResponse](src/models/create-cloud-watch-alarm-template-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateCloudWatchAlarmTemplateError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createCloudWatchAlarmTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCloudWatchAlarmTemplateResponse, Prod.CreateCloudWatchAlarmTemplateError&gt;</code>, with `result.value` of type <code>[CreateCloudWatchAlarmTemplateResponse](src/models/create-cloud-watch-alarm-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCloudWatchAlarmTemplateGroup(request?: Prod.CreateCloudWatchAlarmTemplateGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateCloudWatchAlarmTemplateGroupResponse, Prod.CreateCloudWatchAlarmTemplateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a cloudwatch alarm template group to group your cloudwatch alarm templates and to attach to signal maps for dynamically creating alarms.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createCloudWatchAlarmTemplateGroup();
  // TODO: Handle 'response' of type CreateCloudWatchAlarmTemplateGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateCloudWatchAlarmTemplateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createCloudWatchAlarmTemplateGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCloudWatchAlarmTemplateGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdCloudwatchAlarmTemplateGroupsRequest](src/models/prod-cloudwatch-alarm-template-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createCloudWatchAlarmTemplateGroup(request)`

- **OnSuccess**: <code>[CreateCloudWatchAlarmTemplateGroupResponse](src/models/create-cloud-watch-alarm-template-group-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateCloudWatchAlarmTemplateGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createCloudWatchAlarmTemplateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCloudWatchAlarmTemplateGroupResponse, Prod.CreateCloudWatchAlarmTemplateGroupError&gt;</code>, with `result.value` of type <code>[CreateCloudWatchAlarmTemplateGroupResponse](src/models/create-cloud-watch-alarm-template-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCluster(request?: Prod.CreateClusterRequest, options?: RequestOptions): ApiPromise&lt;CreateClusterResponse, Prod.CreateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new Cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createCluster();
  // TODO: Handle 'response' of type CreateClusterResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createCluster().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateClusterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdClustersRequest](src/models/prod-clusters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createCluster(request)`

- **OnSuccess**: <code>[CreateClusterResponse](src/models/create-cluster-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateClusterError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateClusterResponse, Prod.CreateClusterError&gt;</code>, with `result.value` of type <code>[CreateClusterResponse](src/models/create-cluster-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createEventBridgeRuleTemplate(request?: Prod.CreateEventBridgeRuleTemplateRequest, options?: RequestOptions): ApiPromise&lt;CreateEventBridgeRuleTemplateResponse, Prod.CreateEventBridgeRuleTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an eventbridge rule template to monitor events and send notifications to your targeted resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createEventBridgeRuleTemplate();
  // TODO: Handle 'response' of type CreateEventBridgeRuleTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateEventBridgeRuleTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createEventBridgeRuleTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEventBridgeRuleTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdEventbridgeRuleTemplatesRequest](src/models/prod-eventbridge-rule-templates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createEventBridgeRuleTemplate(request)`

- **OnSuccess**: <code>[CreateEventBridgeRuleTemplateResponse](src/models/create-event-bridge-rule-template-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateEventBridgeRuleTemplateError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createEventBridgeRuleTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEventBridgeRuleTemplateResponse, Prod.CreateEventBridgeRuleTemplateError&gt;</code>, with `result.value` of type <code>[CreateEventBridgeRuleTemplateResponse](src/models/create-event-bridge-rule-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createEventBridgeRuleTemplateGroup(request?: Prod.CreateEventBridgeRuleTemplateGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateEventBridgeRuleTemplateGroupResponse, Prod.CreateEventBridgeRuleTemplateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an eventbridge rule template group to group your eventbridge rule templates and to attach to signal maps for dynamically creating notification rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createEventBridgeRuleTemplateGroup();
  // TODO: Handle 'response' of type CreateEventBridgeRuleTemplateGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateEventBridgeRuleTemplateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createEventBridgeRuleTemplateGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEventBridgeRuleTemplateGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdEventbridgeRuleTemplateGroupsRequest](src/models/prod-eventbridge-rule-template-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createEventBridgeRuleTemplateGroup(request)`

- **OnSuccess**: <code>[CreateEventBridgeRuleTemplateGroupResponse](src/models/create-event-bridge-rule-template-group-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateEventBridgeRuleTemplateGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createEventBridgeRuleTemplateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEventBridgeRuleTemplateGroupResponse, Prod.CreateEventBridgeRuleTemplateGroupError&gt;</code>, with `result.value` of type <code>[CreateEventBridgeRuleTemplateGroupResponse](src/models/create-event-bridge-rule-template-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInput(request?: Prod.CreateInputRequest, options?: RequestOptions): ApiPromise&lt;CreateInputResponse, Prod.CreateInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an input

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createInput();
  // TODO: Handle 'response' of type CreateInputResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createInput().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdInputsRequest](src/models/prod-inputs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createInput(request)`

- **OnSuccess**: <code>[CreateInputResponse](src/models/create-input-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateInputError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateInputResponse, Prod.CreateInputError&gt;</code>, with `result.value` of type <code>[CreateInputResponse](src/models/create-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInputSecurityGroup(request?: Prod.CreateInputSecurityGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateInputSecurityGroupResponse, Prod.CreateInputSecurityGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Input Security Group

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createInputSecurityGroup();
  // TODO: Handle 'response' of type CreateInputSecurityGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateInputSecurityGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createInputSecurityGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateInputSecurityGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdInputSecurityGroupsRequest](src/models/prod-input-security-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createInputSecurityGroup(request)`

- **OnSuccess**: <code>[CreateInputSecurityGroupResponse](src/models/create-input-security-group-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateInputSecurityGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createInputSecurityGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateInputSecurityGroupResponse, Prod.CreateInputSecurityGroupError&gt;</code>, with `result.value` of type <code>[CreateInputSecurityGroupResponse](src/models/create-input-security-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMultiplex(request?: Prod.CreateMultiplexRequest, options?: RequestOptions): ApiPromise&lt;CreateMultiplexResponse, Prod.CreateMultiplexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createMultiplex();
  // TODO: Handle 'response' of type CreateMultiplexResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateMultiplexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createMultiplex().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMultiplexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdMultiplexesRequest](src/models/prod-multiplexes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createMultiplex(request)`

- **OnSuccess**: <code>[CreateMultiplexResponse](src/models/create-multiplex-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateMultiplexError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createMultiplex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMultiplexResponse, Prod.CreateMultiplexError&gt;</code>, with `result.value` of type <code>[CreateMultiplexResponse](src/models/create-multiplex-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMultiplexProgram(request: Prod.CreateMultiplexProgramRequest, options?: RequestOptions): ApiPromise&lt;CreateMultiplexProgramResponse, Prod.CreateMultiplexProgramError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new program in the multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createMultiplexProgram({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type CreateMultiplexProgramResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateMultiplexProgramError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createMultiplexProgram({ multiplexId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMultiplexProgramResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | ID of the multiplex where the program is to be created. |
| <code>body?</code> | <code>[ProdMultiplexesProgramsRequest](src/models/prod-multiplexes-programs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createMultiplexProgram(request)`

- **OnSuccess**: <code>[CreateMultiplexProgramResponse](src/models/create-multiplex-program-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateMultiplexProgramError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createMultiplexProgram(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMultiplexProgramResponse, Prod.CreateMultiplexProgramError&gt;</code>, with `result.value` of type <code>[CreateMultiplexProgramResponse](src/models/create-multiplex-program-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createNetwork(request?: Prod.CreateNetworkRequest, options?: RequestOptions): ApiPromise&lt;CreateNetworkResponse, Prod.CreateNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create as many Networks as you need. You will associate one or more Clusters with each Network.Each Network provides MediaLive Anywhere with required information about the network in your organization that you are using for video encoding using MediaLive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createNetwork();
  // TODO: Handle 'response' of type CreateNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createNetwork().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdNetworksRequest](src/models/prod-networks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createNetwork(request)`

- **OnSuccess**: <code>[CreateNetworkResponse](src/models/create-network-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateNetworkError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateNetworkResponse, Prod.CreateNetworkError&gt;</code>, with `result.value` of type <code>[CreateNetworkResponse](src/models/create-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPartnerInput2(request: Prod.CreatePartnerInput2Request, options?: RequestOptions): ApiPromise&lt;CreatePartnerInputResponse, Prod.CreatePartnerInput2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a partner input

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createPartnerInput2({ inputId: "some example string" });
  // TODO: Handle 'response' of type CreatePartnerInputResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreatePartnerInput2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createPartnerInput2({ inputId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePartnerInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputId</code> | <code>string</code> | Unique ID of the input. |
| <code>body?</code> | <code>[ProdInputsPartnersRequest](src/models/prod-inputs-partners-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createPartnerInput2(request)`

- **OnSuccess**: <code>[CreatePartnerInputResponse](src/models/create-partner-input-response.ts)</code>
- **OnError**: throws <code>[Prod.CreatePartnerInput2Error](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createPartnerInput2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePartnerInputResponse, Prod.CreatePartnerInput2Error&gt;</code>, with `result.value` of type <code>[CreatePartnerInputResponse](src/models/create-partner-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSdiSource(request?: Prod.CreateSdiSourceRequest, options?: RequestOptions): ApiPromise&lt;CreateSdiSourceResponse, Prod.CreateSdiSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an SdiSource for each video source that uses the SDI protocol. You will reference the SdiSource when you create an SDI input in MediaLive. You will also reference it in an SdiSourceMapping, in order to create a connection between the logical SdiSource and the physical SDI card and port that the physical SDI source uses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createSdiSource();
  // TODO: Handle 'response' of type CreateSdiSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateSdiSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createSdiSource().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSdiSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdSdiSourcesRequest](src/models/prod-sdi-sources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createSdiSource(request)`

- **OnSuccess**: <code>[CreateSdiSourceResponse](src/models/create-sdi-source-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateSdiSourceError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createSdiSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSdiSourceResponse, Prod.CreateSdiSourceError&gt;</code>, with `result.value` of type <code>[CreateSdiSourceResponse](src/models/create-sdi-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSignalMap(request?: Prod.CreateSignalMapRequest, options?: RequestOptions): ApiPromise&lt;CreateSignalMapResponse, Prod.CreateSignalMapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates the creation of a new signal map. Will discover a new mediaResourceMap based on the provided discoveryEntryPointArn.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createSignalMap();
  // TODO: Handle 'response' of type CreateSignalMapResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateSignalMapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createSignalMap().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSignalMapResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProdSignalMapsRequest](src/models/prod-signal-maps-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createSignalMap(request)`

- **OnSuccess**: <code>[CreateSignalMapResponse](src/models/create-signal-map-response.ts)</code>
- **OnError**: throws <code>[Prod.CreateSignalMapError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createSignalMap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSignalMapResponse, Prod.CreateSignalMapError&gt;</code>, with `result.value` of type <code>[CreateSignalMapResponse](src/models/create-signal-map-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTags(request: Prod.CreateTagsRequest, options?: RequestOptions): ApiPromise&lt;string, Prod.CreateTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create tags for a resource

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.createTags({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Prod.CreateTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.createTags({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.createTags(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Prod.CreateTagsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.createTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Prod.CreateTagsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteChannel(request: Prod.DeleteChannelRequest, options?: RequestOptions): ApiPromise&lt;DeleteChannelResponse, Prod.DeleteChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts deletion of channel. The associated outputs are also deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteChannel({ channelId: "some example string" });
  // TODO: Handle 'response' of type DeleteChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.deleteChannel({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | Unique ID of the channel. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteChannel(request)`

- **OnSuccess**: <code>[DeleteChannelResponse](src/models/delete-channel-response.ts)</code>
- **OnError**: throws <code>[Prod.DeleteChannelError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteChannelResponse, Prod.DeleteChannelError&gt;</code>, with `result.value` of type <code>[DeleteChannelResponse](src/models/delete-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCloudWatchAlarmTemplate(request: Prod.DeleteCloudWatchAlarmTemplateRequest, options?: RequestOptions): ApiPromise&lt;string, Prod.DeleteCloudWatchAlarmTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a cloudwatch alarm template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteCloudWatchAlarmTemplate({ identifier: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteCloudWatchAlarmTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .deleteCloudWatchAlarmTemplate({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A cloudwatch alarm template's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteCloudWatchAlarmTemplate(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Prod.DeleteCloudWatchAlarmTemplateError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteCloudWatchAlarmTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Prod.DeleteCloudWatchAlarmTemplateError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCloudWatchAlarmTemplateGroup(request: Prod.DeleteCloudWatchAlarmTemplateGroupRequest, options?: RequestOptions): ApiPromise&lt;string, Prod.DeleteCloudWatchAlarmTemplateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a cloudwatch alarm template group. You must detach this group from all signal maps and ensure its existing templates are moved to another group or deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteCloudWatchAlarmTemplateGroup({
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteCloudWatchAlarmTemplateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .deleteCloudWatchAlarmTemplateGroup({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A cloudwatch alarm template group's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteCloudWatchAlarmTemplateGroup(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Prod.DeleteCloudWatchAlarmTemplateGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteCloudWatchAlarmTemplateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Prod.DeleteCloudWatchAlarmTemplateGroupError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCluster(request: Prod.DeleteClusterRequest, options?: RequestOptions): ApiPromise&lt;DeleteClusterResponse, Prod.DeleteClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Cluster. The Cluster must be idle.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteCluster({ clusterId: "some example string" });
  // TODO: Handle 'response' of type DeleteClusterResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.deleteCluster({ clusterId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteClusterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteCluster(request)`

- **OnSuccess**: <code>[DeleteClusterResponse](src/models/delete-cluster-response.ts)</code>
- **OnError**: throws <code>[Prod.DeleteClusterError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteClusterResponse, Prod.DeleteClusterError&gt;</code>, with `result.value` of type <code>[DeleteClusterResponse](src/models/delete-cluster-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEventBridgeRuleTemplate(request: Prod.DeleteEventBridgeRuleTemplateRequest, options?: RequestOptions): ApiPromise&lt;string, Prod.DeleteEventBridgeRuleTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an eventbridge rule template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteEventBridgeRuleTemplate({ identifier: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteEventBridgeRuleTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .deleteEventBridgeRuleTemplate({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An eventbridge rule template's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteEventBridgeRuleTemplate(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Prod.DeleteEventBridgeRuleTemplateError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteEventBridgeRuleTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Prod.DeleteEventBridgeRuleTemplateError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEventBridgeRuleTemplateGroup(request: Prod.DeleteEventBridgeRuleTemplateGroupRequest, options?: RequestOptions): ApiPromise&lt;string, Prod.DeleteEventBridgeRuleTemplateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an eventbridge rule template group. You must detach this group from all signal maps and ensure its existing templates are moved to another group or deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteEventBridgeRuleTemplateGroup({
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteEventBridgeRuleTemplateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .deleteEventBridgeRuleTemplateGroup({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An eventbridge rule template group's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteEventBridgeRuleTemplateGroup(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Prod.DeleteEventBridgeRuleTemplateGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteEventBridgeRuleTemplateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Prod.DeleteEventBridgeRuleTemplateGroupError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInput(request: Prod.DeleteInputRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Prod.DeleteInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the input end point

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteInput({ inputId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.deleteInput({ inputId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputId</code> | <code>string</code> | Unique ID of the input |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteInput(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Prod.DeleteInputError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Prod.DeleteInputError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInputSecurityGroup(request: Prod.DeleteInputSecurityGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Prod.DeleteInputSecurityGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Input Security Group

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteInputSecurityGroup({
    inputSecurityGroupId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteInputSecurityGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .deleteInputSecurityGroup({ inputSecurityGroupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputSecurityGroupId</code> | <code>string</code> | The Input Security Group to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteInputSecurityGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Prod.DeleteInputSecurityGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteInputSecurityGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Prod.DeleteInputSecurityGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMultiplex(request: Prod.DeleteMultiplexRequest, options?: RequestOptions): ApiPromise&lt;DeleteMultiplexResponse, Prod.DeleteMultiplexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a multiplex. The multiplex must be idle.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteMultiplex({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type DeleteMultiplexResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteMultiplexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.deleteMultiplex({ multiplexId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteMultiplexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteMultiplex(request)`

- **OnSuccess**: <code>[DeleteMultiplexResponse](src/models/delete-multiplex-response.ts)</code>
- **OnError**: throws <code>[Prod.DeleteMultiplexError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteMultiplex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteMultiplexResponse, Prod.DeleteMultiplexError&gt;</code>, with `result.value` of type <code>[DeleteMultiplexResponse](src/models/delete-multiplex-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMultiplexProgram(request: Prod.DeleteMultiplexProgramRequest, options?: RequestOptions): ApiPromise&lt;DeleteMultiplexProgramResponse, Prod.DeleteMultiplexProgramError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a program from a multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteMultiplexProgram({
    multiplexId: "some example string",
    programName: "some example string",
  });
  // TODO: Handle 'response' of type DeleteMultiplexProgramResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteMultiplexProgramError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .deleteMultiplexProgram({ multiplexId: "some example string", programName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteMultiplexProgramResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex that the program belongs to. |
| <code>programName</code> | <code>string</code> | The multiplex program name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteMultiplexProgram(request)`

- **OnSuccess**: <code>[DeleteMultiplexProgramResponse](src/models/delete-multiplex-program-response.ts)</code>
- **OnError**: throws <code>[Prod.DeleteMultiplexProgramError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteMultiplexProgram(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteMultiplexProgramResponse, Prod.DeleteMultiplexProgramError&gt;</code>, with `result.value` of type <code>[DeleteMultiplexProgramResponse](src/models/delete-multiplex-program-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteNetwork(request: Prod.DeleteNetworkRequest, options?: RequestOptions): ApiPromise&lt;DeleteNetworkResponse, Prod.DeleteNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a Network. The Network must have no resources associated with it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteNetwork({ networkId: "some example string" });
  // TODO: Handle 'response' of type DeleteNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.deleteNetwork({ networkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>networkId</code> | <code>string</code> | The ID of the network. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteNetwork(request)`

- **OnSuccess**: <code>[DeleteNetworkResponse](src/models/delete-network-response.ts)</code>
- **OnError**: throws <code>[Prod.DeleteNetworkError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteNetworkResponse, Prod.DeleteNetworkError&gt;</code>, with `result.value` of type <code>[DeleteNetworkResponse](src/models/delete-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReservation(request: Prod.DeleteReservationRequest, options?: RequestOptions): ApiPromise&lt;DeleteReservationResponse, Prod.DeleteReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an expired reservation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteReservation({ reservationId: "some example string" });
  // TODO: Handle 'response' of type DeleteReservationResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.deleteReservation({ reservationId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteReservationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reservationId</code> | <code>string</code> | Unique reservation ID, e.g. '1234567' |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteReservation(request)`

- **OnSuccess**: <code>[DeleteReservationResponse](src/models/delete-reservation-response.ts)</code>
- **OnError**: throws <code>[Prod.DeleteReservationError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteReservationResponse, Prod.DeleteReservationError&gt;</code>, with `result.value` of type <code>[DeleteReservationResponse](src/models/delete-reservation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSchedule(request: Prod.DeleteScheduleRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Prod.DeleteScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete all schedule actions on a channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteSchedule({ channelId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.deleteSchedule({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | Id of the channel whose schedule is being deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteSchedule(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Prod.DeleteScheduleError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Prod.DeleteScheduleError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSdiSource(request: Prod.DeleteSdiSourceRequest, options?: RequestOptions): ApiPromise&lt;DeleteSdiSourceResponse, Prod.DeleteSdiSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an SdiSource. The SdiSource must not be part of any SidSourceMapping and must not be attached to any input.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteSdiSource({ sdiSourceId: "some example string" });
  // TODO: Handle 'response' of type DeleteSdiSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteSdiSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.deleteSdiSource({ sdiSourceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteSdiSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sdiSourceId</code> | <code>string</code> | The ID of the SdiSource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteSdiSource(request)`

- **OnSuccess**: <code>[DeleteSdiSourceResponse](src/models/delete-sdi-source-response.ts)</code>
- **OnError**: throws <code>[Prod.DeleteSdiSourceError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteSdiSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteSdiSourceResponse, Prod.DeleteSdiSourceError&gt;</code>, with `result.value` of type <code>[DeleteSdiSourceResponse](src/models/delete-sdi-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSignalMap(request: Prod.DeleteSignalMapRequest, options?: RequestOptions): ApiPromise&lt;string, Prod.DeleteSignalMapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified signal map.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteSignalMap({ identifier: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteSignalMapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.deleteSignalMap({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A signal map's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteSignalMap(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Prod.DeleteSignalMapError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteSignalMap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Prod.DeleteSignalMapError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTags(request: Prod.DeleteTagsRequest, options?: RequestOptions): ApiPromise&lt;string, Prod.DeleteTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags for a resource

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.deleteTags({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Prod.DeleteTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .deleteTags({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | - |
| <code>tagKeys</code> | <code>string[]</code> | An array of tag keys to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.deleteTags(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Prod.DeleteTagsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.deleteTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Prod.DeleteTagsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountConfiguration(options?: RequestOptions): ApiPromise&lt;DescribeAccountConfigurationResponse, Prod.DescribeAccountConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describe account configuration

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeAccountConfiguration();
  // TODO: Handle 'response' of type DescribeAccountConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeAccountConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeAccountConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAccountConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeAccountConfiguration()`

- **OnSuccess**: <code>[DescribeAccountConfigurationResponse](src/models/describe-account-configuration-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeAccountConfigurationError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeAccountConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAccountConfigurationResponse, Prod.DescribeAccountConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeAccountConfigurationResponse](src/models/describe-account-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeChannel(request: Prod.DescribeChannelRequest, options?: RequestOptions): ApiPromise&lt;DescribeChannelResponse, Prod.DescribeChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets details about a channel

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeChannel({ channelId: "some example string" });
  // TODO: Handle 'response' of type DescribeChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeChannel({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | channel ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeChannel(request)`

- **OnSuccess**: <code>[DescribeChannelResponse](src/models/describe-channel-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeChannelError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeChannelResponse, Prod.DescribeChannelError&gt;</code>, with `result.value` of type <code>[DescribeChannelResponse](src/models/describe-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCluster(request: Prod.DescribeClusterRequest, options?: RequestOptions): ApiPromise&lt;DescribeClusterResponse, Prod.DescribeClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get details about a Cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeCluster({ clusterId: "some example string" });
  // TODO: Handle 'response' of type DescribeClusterResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeCluster({ clusterId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeClusterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeCluster(request)`

- **OnSuccess**: <code>[DescribeClusterResponse](src/models/describe-cluster-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeClusterError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeClusterResponse, Prod.DescribeClusterError&gt;</code>, with `result.value` of type <code>[DescribeClusterResponse](src/models/describe-cluster-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInput(request: Prod.DescribeInputRequest, options?: RequestOptions): ApiPromise&lt;DescribeInputResponse, Prod.DescribeInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Produces details about an input

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeInput({ inputId: "some example string" });
  // TODO: Handle 'response' of type DescribeInputResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeInput({ inputId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputId</code> | <code>string</code> | Unique ID of the input |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeInput(request)`

- **OnSuccess**: <code>[DescribeInputResponse](src/models/describe-input-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeInputError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeInputResponse, Prod.DescribeInputError&gt;</code>, with `result.value` of type <code>[DescribeInputResponse](src/models/describe-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInputDevice(request: Prod.DescribeInputDeviceRequest, options?: RequestOptions): ApiPromise&lt;DescribeInputDeviceResponse, Prod.DescribeInputDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details for the input device

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeInputDevice({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type DescribeInputDeviceResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeInputDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeInputDevice({ inputDeviceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeInputDeviceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of this input device. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeInputDevice(request)`

- **OnSuccess**: <code>[DescribeInputDeviceResponse](src/models/describe-input-device-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeInputDeviceError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeInputDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeInputDeviceResponse, Prod.DescribeInputDeviceError&gt;</code>, with `result.value` of type <code>[DescribeInputDeviceResponse](src/models/describe-input-device-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInputDeviceThumbnail2(request: Prod.DescribeInputDeviceThumbnail2Request, options?: RequestOptions): ApiPromise&lt;DescribeInputDeviceThumbnailResponse, Prod.DescribeInputDeviceThumbnail2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest thumbnail data for the input device.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeInputDeviceThumbnail2({
    inputDeviceId: "some example string",
    accept: Accept.ImageJpeg,
  });
  // TODO: Handle 'response' of type DescribeInputDeviceThumbnailResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeInputDeviceThumbnail2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .describeInputDeviceThumbnail2({ inputDeviceId: "some example string", accept: Accept.ImageJpeg })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeInputDeviceThumbnailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of this input device. For example, hd-123456789abcdef. |
| <code>accept</code> | <code>[Accept](src/models/accept.ts)</code> | The HTTP Accept header. Indicates the requested type for the thumbnail. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeInputDeviceThumbnail2(request)`

- **OnSuccess**: <code>[DescribeInputDeviceThumbnailResponse](src/models/describe-input-device-thumbnail-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeInputDeviceThumbnail2Error](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeInputDeviceThumbnail2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeInputDeviceThumbnailResponse, Prod.DescribeInputDeviceThumbnail2Error&gt;</code>, with `result.value` of type <code>[DescribeInputDeviceThumbnailResponse](src/models/describe-input-device-thumbnail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInputSecurityGroup(request: Prod.DescribeInputSecurityGroupRequest, options?: RequestOptions): ApiPromise&lt;DescribeInputSecurityGroupResponse, Prod.DescribeInputSecurityGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Produces a summary of an Input Security Group

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeInputSecurityGroup({
    inputSecurityGroupId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeInputSecurityGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeInputSecurityGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .describeInputSecurityGroup({ inputSecurityGroupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeInputSecurityGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputSecurityGroupId</code> | <code>string</code> | The id of the Input Security Group to describe |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeInputSecurityGroup(request)`

- **OnSuccess**: <code>[DescribeInputSecurityGroupResponse](src/models/describe-input-security-group-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeInputSecurityGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeInputSecurityGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeInputSecurityGroupResponse, Prod.DescribeInputSecurityGroupError&gt;</code>, with `result.value` of type <code>[DescribeInputSecurityGroupResponse](src/models/describe-input-security-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMultiplex(request: Prod.DescribeMultiplexRequest, options?: RequestOptions): ApiPromise&lt;DescribeMultiplexResponse, Prod.DescribeMultiplexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets details about a multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeMultiplex({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type DescribeMultiplexResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeMultiplexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeMultiplex({ multiplexId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeMultiplexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeMultiplex(request)`

- **OnSuccess**: <code>[DescribeMultiplexResponse](src/models/describe-multiplex-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeMultiplexError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeMultiplex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeMultiplexResponse, Prod.DescribeMultiplexError&gt;</code>, with `result.value` of type <code>[DescribeMultiplexResponse](src/models/describe-multiplex-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMultiplexProgram(request: Prod.DescribeMultiplexProgramRequest, options?: RequestOptions): ApiPromise&lt;DescribeMultiplexProgramResponse, Prod.DescribeMultiplexProgramError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the details for a program in a multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeMultiplexProgram({
    multiplexId: "some example string",
    programName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeMultiplexProgramResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeMultiplexProgramError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .describeMultiplexProgram({ multiplexId: "some example string", programName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeMultiplexProgramResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex that the program belongs to. |
| <code>programName</code> | <code>string</code> | The name of the program. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeMultiplexProgram(request)`

- **OnSuccess**: <code>[DescribeMultiplexProgramResponse](src/models/describe-multiplex-program-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeMultiplexProgramError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeMultiplexProgram(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeMultiplexProgramResponse, Prod.DescribeMultiplexProgramError&gt;</code>, with `result.value` of type <code>[DescribeMultiplexProgramResponse](src/models/describe-multiplex-program-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeNetwork(request: Prod.DescribeNetworkRequest, options?: RequestOptions): ApiPromise&lt;DescribeNetworkResponse, Prod.DescribeNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get details about a Network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeNetwork({ networkId: "some example string" });
  // TODO: Handle 'response' of type DescribeNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeNetwork({ networkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>networkId</code> | <code>string</code> | The ID of the network. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeNetwork(request)`

- **OnSuccess**: <code>[DescribeNetworkResponse](src/models/describe-network-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeNetworkError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeNetworkResponse, Prod.DescribeNetworkError&gt;</code>, with `result.value` of type <code>[DescribeNetworkResponse](src/models/describe-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOffering(request: Prod.DescribeOfferingRequest, options?: RequestOptions): ApiPromise&lt;DescribeOfferingResponse, Prod.DescribeOfferingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get details for an offering.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeOffering({ offeringId: "some example string" });
  // TODO: Handle 'response' of type DescribeOfferingResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeOfferingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeOffering({ offeringId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeOfferingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offeringId</code> | <code>string</code> | Unique offering ID, e.g. '87654321' |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeOffering(request)`

- **OnSuccess**: <code>[DescribeOfferingResponse](src/models/describe-offering-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeOfferingError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeOffering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeOfferingResponse, Prod.DescribeOfferingError&gt;</code>, with `result.value` of type <code>[DescribeOfferingResponse](src/models/describe-offering-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReservation(request: Prod.DescribeReservationRequest, options?: RequestOptions): ApiPromise&lt;DescribeReservationResponse, Prod.DescribeReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get details for a reservation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeReservation({ reservationId: "some example string" });
  // TODO: Handle 'response' of type DescribeReservationResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeReservation({ reservationId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeReservationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reservationId</code> | <code>string</code> | Unique reservation ID, e.g. '1234567' |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeReservation(request)`

- **OnSuccess**: <code>[DescribeReservationResponse](src/models/describe-reservation-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeReservationError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeReservationResponse, Prod.DescribeReservationError&gt;</code>, with `result.value` of type <code>[DescribeReservationResponse](src/models/describe-reservation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSchedule(request: Prod.DescribeScheduleRequest, options?: RequestOptions): ApiPromise&lt;DescribeScheduleResponse, Prod.DescribeScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a channel schedule

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeSchedule({ channelId: "some example string" });
  // TODO: Handle 'response' of type DescribeScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeSchedule({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | Id of the channel whose schedule is being updated. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeSchedule(request)`

- **OnSuccess**: <code>[DescribeScheduleResponse](src/models/describe-schedule-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeScheduleError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeScheduleResponse, Prod.DescribeScheduleError&gt;</code>, with `result.value` of type <code>[DescribeScheduleResponse](src/models/describe-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSdiSource(request: Prod.DescribeSdiSourceRequest, options?: RequestOptions): ApiPromise&lt;DescribeSdiSourceResponse, Prod.DescribeSdiSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets details about a SdiSource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.describeSdiSource({ sdiSourceId: "some example string" });
  // TODO: Handle 'response' of type DescribeSdiSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.DescribeSdiSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.describeSdiSource({ sdiSourceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeSdiSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sdiSourceId</code> | <code>string</code> | Get details about an SdiSource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.describeSdiSource(request)`

- **OnSuccess**: <code>[DescribeSdiSourceResponse](src/models/describe-sdi-source-response.ts)</code>
- **OnError**: throws <code>[Prod.DescribeSdiSourceError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.describeSdiSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeSdiSourceResponse, Prod.DescribeSdiSourceError&gt;</code>, with `result.value` of type <code>[DescribeSdiSourceResponse](src/models/describe-sdi-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCloudWatchAlarmTemplate(request: Prod.GetCloudWatchAlarmTemplateRequest, options?: RequestOptions): ApiPromise&lt;GetCloudWatchAlarmTemplateResponse, Prod.GetCloudWatchAlarmTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified cloudwatch alarm template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.getCloudWatchAlarmTemplate({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetCloudWatchAlarmTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.GetCloudWatchAlarmTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .getCloudWatchAlarmTemplate({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCloudWatchAlarmTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A cloudwatch alarm template's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.getCloudWatchAlarmTemplate(request)`

- **OnSuccess**: <code>[GetCloudWatchAlarmTemplateResponse](src/models/get-cloud-watch-alarm-template-response.ts)</code>
- **OnError**: throws <code>[Prod.GetCloudWatchAlarmTemplateError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.getCloudWatchAlarmTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCloudWatchAlarmTemplateResponse, Prod.GetCloudWatchAlarmTemplateError&gt;</code>, with `result.value` of type <code>[GetCloudWatchAlarmTemplateResponse](src/models/get-cloud-watch-alarm-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCloudWatchAlarmTemplateGroup(request: Prod.GetCloudWatchAlarmTemplateGroupRequest, options?: RequestOptions): ApiPromise&lt;GetCloudWatchAlarmTemplateGroupResponse, Prod.GetCloudWatchAlarmTemplateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified cloudwatch alarm template group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.getCloudWatchAlarmTemplateGroup({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetCloudWatchAlarmTemplateGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.GetCloudWatchAlarmTemplateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .getCloudWatchAlarmTemplateGroup({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCloudWatchAlarmTemplateGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A cloudwatch alarm template group's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.getCloudWatchAlarmTemplateGroup(request)`

- **OnSuccess**: <code>[GetCloudWatchAlarmTemplateGroupResponse](src/models/get-cloud-watch-alarm-template-group-response.ts)</code>
- **OnError**: throws <code>[Prod.GetCloudWatchAlarmTemplateGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.getCloudWatchAlarmTemplateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCloudWatchAlarmTemplateGroupResponse, Prod.GetCloudWatchAlarmTemplateGroupError&gt;</code>, with `result.value` of type <code>[GetCloudWatchAlarmTemplateGroupResponse](src/models/get-cloud-watch-alarm-template-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEventBridgeRuleTemplate(request: Prod.GetEventBridgeRuleTemplateRequest, options?: RequestOptions): ApiPromise&lt;GetEventBridgeRuleTemplateResponse, Prod.GetEventBridgeRuleTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified eventbridge rule template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.getEventBridgeRuleTemplate({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetEventBridgeRuleTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.GetEventBridgeRuleTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .getEventBridgeRuleTemplate({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEventBridgeRuleTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An eventbridge rule template's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.getEventBridgeRuleTemplate(request)`

- **OnSuccess**: <code>[GetEventBridgeRuleTemplateResponse](src/models/get-event-bridge-rule-template-response.ts)</code>
- **OnError**: throws <code>[Prod.GetEventBridgeRuleTemplateError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.getEventBridgeRuleTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEventBridgeRuleTemplateResponse, Prod.GetEventBridgeRuleTemplateError&gt;</code>, with `result.value` of type <code>[GetEventBridgeRuleTemplateResponse](src/models/get-event-bridge-rule-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEventBridgeRuleTemplateGroup(request: Prod.GetEventBridgeRuleTemplateGroupRequest, options?: RequestOptions): ApiPromise&lt;GetEventBridgeRuleTemplateGroupResponse, Prod.GetEventBridgeRuleTemplateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified eventbridge rule template group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.getEventBridgeRuleTemplateGroup({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetEventBridgeRuleTemplateGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.GetEventBridgeRuleTemplateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .getEventBridgeRuleTemplateGroup({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEventBridgeRuleTemplateGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An eventbridge rule template group's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.getEventBridgeRuleTemplateGroup(request)`

- **OnSuccess**: <code>[GetEventBridgeRuleTemplateGroupResponse](src/models/get-event-bridge-rule-template-group-response.ts)</code>
- **OnError**: throws <code>[Prod.GetEventBridgeRuleTemplateGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.getEventBridgeRuleTemplateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEventBridgeRuleTemplateGroupResponse, Prod.GetEventBridgeRuleTemplateGroupError&gt;</code>, with `result.value` of type <code>[GetEventBridgeRuleTemplateGroupResponse](src/models/get-event-bridge-rule-template-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSignalMap(request: Prod.GetSignalMapRequest, options?: RequestOptions): ApiPromise&lt;GetSignalMapResponse, Prod.GetSignalMapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified signal map.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.getSignalMap({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetSignalMapResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.GetSignalMapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.getSignalMap({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSignalMapResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A signal map's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.getSignalMap(request)`

- **OnSuccess**: <code>[GetSignalMapResponse](src/models/get-signal-map-response.ts)</code>
- **OnError**: throws <code>[Prod.GetSignalMapError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.getSignalMap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSignalMapResponse, Prod.GetSignalMapError&gt;</code>, with `result.value` of type <code>[GetSignalMapResponse](src/models/get-signal-map-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listChannels(request?: Prod.ListChannelsRequest, options?: RequestOptions): ApiPromise&lt;ListChannelsResponse, Prod.ListChannelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Produces list of channels that have been created

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listChannels();
  // TODO: Handle 'response' of type ListChannelsResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListChannelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listChannels().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListChannelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listChannels(request)`

- **OnSuccess**: <code>[ListChannelsResponse](src/models/list-channels-response.ts)</code>
- **OnError**: throws <code>[Prod.ListChannelsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listChannels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListChannelsResponse, Prod.ListChannelsError&gt;</code>, with `result.value` of type <code>[ListChannelsResponse](src/models/list-channels-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCloudWatchAlarmTemplateGroups(request?: Prod.ListCloudWatchAlarmTemplateGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListCloudWatchAlarmTemplateGroupsResponse, Prod.ListCloudWatchAlarmTemplateGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists cloudwatch alarm template groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listCloudWatchAlarmTemplateGroups();
  // TODO: Handle 'response' of type ListCloudWatchAlarmTemplateGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListCloudWatchAlarmTemplateGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listCloudWatchAlarmTemplateGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCloudWatchAlarmTemplateGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next set of results in paginated list responses. |
| <code>scope?</code> | <code>string</code> | Represents the scope of a resource, with options for all scopes, AWS provided resources, or local resources. |
| <code>signalMapIdentifier?</code> | <code>string</code> | A signal map's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listCloudWatchAlarmTemplateGroups(request)`

- **OnSuccess**: <code>[ListCloudWatchAlarmTemplateGroupsResponse](src/models/list-cloud-watch-alarm-template-groups-response.ts)</code>
- **OnError**: throws <code>[Prod.ListCloudWatchAlarmTemplateGroupsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listCloudWatchAlarmTemplateGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCloudWatchAlarmTemplateGroupsResponse, Prod.ListCloudWatchAlarmTemplateGroupsError&gt;</code>, with `result.value` of type <code>[ListCloudWatchAlarmTemplateGroupsResponse](src/models/list-cloud-watch-alarm-template-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCloudWatchAlarmTemplates(request?: Prod.ListCloudWatchAlarmTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListCloudWatchAlarmTemplatesResponse, Prod.ListCloudWatchAlarmTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists cloudwatch alarm templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listCloudWatchAlarmTemplates();
  // TODO: Handle 'response' of type ListCloudWatchAlarmTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListCloudWatchAlarmTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listCloudWatchAlarmTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCloudWatchAlarmTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupIdentifier?</code> | <code>string</code> | A cloudwatch alarm template group's identifier. Can be either be its id or current name. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next set of results in paginated list responses. |
| <code>scope?</code> | <code>string</code> | Represents the scope of a resource, with options for all scopes, AWS provided resources, or local resources. |
| <code>signalMapIdentifier?</code> | <code>string</code> | A signal map's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listCloudWatchAlarmTemplates(request)`

- **OnSuccess**: <code>[ListCloudWatchAlarmTemplatesResponse](src/models/list-cloud-watch-alarm-templates-response.ts)</code>
- **OnError**: throws <code>[Prod.ListCloudWatchAlarmTemplatesError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listCloudWatchAlarmTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCloudWatchAlarmTemplatesResponse, Prod.ListCloudWatchAlarmTemplatesError&gt;</code>, with `result.value` of type <code>[ListCloudWatchAlarmTemplatesResponse](src/models/list-cloud-watch-alarm-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClusters(request?: Prod.ListClustersRequest, options?: RequestOptions): ApiPromise&lt;ListClustersResponse, Prod.ListClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the list of Clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listClusters();
  // TODO: Handle 'response' of type ListClustersResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listClusters().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListClustersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listClusters(request)`

- **OnSuccess**: <code>[ListClustersResponse](src/models/list-clusters-response.ts)</code>
- **OnError**: throws <code>[Prod.ListClustersError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListClustersResponse, Prod.ListClustersError&gt;</code>, with `result.value` of type <code>[ListClustersResponse](src/models/list-clusters-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventBridgeRuleTemplateGroups(request?: Prod.ListEventBridgeRuleTemplateGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListEventBridgeRuleTemplateGroupsResponse, Prod.ListEventBridgeRuleTemplateGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists eventbridge rule template groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listEventBridgeRuleTemplateGroups();
  // TODO: Handle 'response' of type ListEventBridgeRuleTemplateGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListEventBridgeRuleTemplateGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listEventBridgeRuleTemplateGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEventBridgeRuleTemplateGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next set of results in paginated list responses. |
| <code>signalMapIdentifier?</code> | <code>string</code> | A signal map's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listEventBridgeRuleTemplateGroups(request)`

- **OnSuccess**: <code>[ListEventBridgeRuleTemplateGroupsResponse](src/models/list-event-bridge-rule-template-groups-response.ts)</code>
- **OnError**: throws <code>[Prod.ListEventBridgeRuleTemplateGroupsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listEventBridgeRuleTemplateGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEventBridgeRuleTemplateGroupsResponse, Prod.ListEventBridgeRuleTemplateGroupsError&gt;</code>, with `result.value` of type <code>[ListEventBridgeRuleTemplateGroupsResponse](src/models/list-event-bridge-rule-template-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventBridgeRuleTemplates(request?: Prod.ListEventBridgeRuleTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListEventBridgeRuleTemplatesResponse, Prod.ListEventBridgeRuleTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists eventbridge rule templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listEventBridgeRuleTemplates();
  // TODO: Handle 'response' of type ListEventBridgeRuleTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListEventBridgeRuleTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listEventBridgeRuleTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEventBridgeRuleTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupIdentifier?</code> | <code>string</code> | An eventbridge rule template group's identifier. Can be either be its id or current name. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next set of results in paginated list responses. |
| <code>signalMapIdentifier?</code> | <code>string</code> | A signal map's identifier. Can be either be its id or current name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listEventBridgeRuleTemplates(request)`

- **OnSuccess**: <code>[ListEventBridgeRuleTemplatesResponse](src/models/list-event-bridge-rule-templates-response.ts)</code>
- **OnError**: throws <code>[Prod.ListEventBridgeRuleTemplatesError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listEventBridgeRuleTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEventBridgeRuleTemplatesResponse, Prod.ListEventBridgeRuleTemplatesError&gt;</code>, with `result.value` of type <code>[ListEventBridgeRuleTemplatesResponse](src/models/list-event-bridge-rule-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInputDeviceTransfers(request: Prod.ListInputDeviceTransfersRequest, options?: RequestOptions): ApiPromise&lt;ListInputDeviceTransfersResponse, Prod.ListInputDeviceTransfersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List input devices that are currently being transferred. List input devices that you are transferring from your AWS account or input devices that another AWS account is transferring to you.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listInputDeviceTransfers({ transferType: "some example string" });
  // TODO: Handle 'response' of type ListInputDeviceTransfersResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListInputDeviceTransfersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .listInputDeviceTransfers({ transferType: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInputDeviceTransfersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>transferType</code> | <code>string</code> | - |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listInputDeviceTransfers(request)`

- **OnSuccess**: <code>[ListInputDeviceTransfersResponse](src/models/list-input-device-transfers-response.ts)</code>
- **OnError**: throws <code>[Prod.ListInputDeviceTransfersError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listInputDeviceTransfers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInputDeviceTransfersResponse, Prod.ListInputDeviceTransfersError&gt;</code>, with `result.value` of type <code>[ListInputDeviceTransfersResponse](src/models/list-input-device-transfers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInputDevices(request?: Prod.ListInputDevicesRequest, options?: RequestOptions): ApiPromise&lt;ListInputDevicesResponse, Prod.ListInputDevicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List input devices

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listInputDevices();
  // TODO: Handle 'response' of type ListInputDevicesResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListInputDevicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listInputDevices().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInputDevicesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listInputDevices(request)`

- **OnSuccess**: <code>[ListInputDevicesResponse](src/models/list-input-devices-response.ts)</code>
- **OnError**: throws <code>[Prod.ListInputDevicesError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listInputDevices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInputDevicesResponse, Prod.ListInputDevicesError&gt;</code>, with `result.value` of type <code>[ListInputDevicesResponse](src/models/list-input-devices-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInputSecurityGroups(request?: Prod.ListInputSecurityGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListInputSecurityGroupsResponse, Prod.ListInputSecurityGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Produces a list of Input Security Groups for an account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listInputSecurityGroups();
  // TODO: Handle 'response' of type ListInputSecurityGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListInputSecurityGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listInputSecurityGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInputSecurityGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listInputSecurityGroups(request)`

- **OnSuccess**: <code>[ListInputSecurityGroupsResponse](src/models/list-input-security-groups-response.ts)</code>
- **OnError**: throws <code>[Prod.ListInputSecurityGroupsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listInputSecurityGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInputSecurityGroupsResponse, Prod.ListInputSecurityGroupsError&gt;</code>, with `result.value` of type <code>[ListInputSecurityGroupsResponse](src/models/list-input-security-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInputs(request?: Prod.ListInputsRequest, options?: RequestOptions): ApiPromise&lt;ListInputsResponse, Prod.ListInputsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Produces list of inputs that have been created

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listInputs();
  // TODO: Handle 'response' of type ListInputsResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListInputsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listInputs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInputsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listInputs(request)`

- **OnSuccess**: <code>[ListInputsResponse](src/models/list-inputs-response.ts)</code>
- **OnError**: throws <code>[Prod.ListInputsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listInputs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInputsResponse, Prod.ListInputsError&gt;</code>, with `result.value` of type <code>[ListInputsResponse](src/models/list-inputs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMultiplexPrograms(request: Prod.ListMultiplexProgramsRequest, options?: RequestOptions): ApiPromise&lt;ListMultiplexProgramsResponse, Prod.ListMultiplexProgramsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the programs that currently exist for a specific multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listMultiplexPrograms({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type ListMultiplexProgramsResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListMultiplexProgramsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listMultiplexPrograms({ multiplexId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMultiplexProgramsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex that the programs belong to. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listMultiplexPrograms(request)`

- **OnSuccess**: <code>[ListMultiplexProgramsResponse](src/models/list-multiplex-programs-response.ts)</code>
- **OnError**: throws <code>[Prod.ListMultiplexProgramsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listMultiplexPrograms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMultiplexProgramsResponse, Prod.ListMultiplexProgramsError&gt;</code>, with `result.value` of type <code>[ListMultiplexProgramsResponse](src/models/list-multiplex-programs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMultiplexes(request?: Prod.ListMultiplexesRequest, options?: RequestOptions): ApiPromise&lt;ListMultiplexesResponse, Prod.ListMultiplexesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a list of the existing multiplexes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listMultiplexes();
  // TODO: Handle 'response' of type ListMultiplexesResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListMultiplexesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listMultiplexes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMultiplexesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listMultiplexes(request)`

- **OnSuccess**: <code>[ListMultiplexesResponse](src/models/list-multiplexes-response.ts)</code>
- **OnError**: throws <code>[Prod.ListMultiplexesError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listMultiplexes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMultiplexesResponse, Prod.ListMultiplexesError&gt;</code>, with `result.value` of type <code>[ListMultiplexesResponse](src/models/list-multiplexes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworks(request?: Prod.ListNetworksRequest, options?: RequestOptions): ApiPromise&lt;ListNetworksResponse, Prod.ListNetworksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the list of Networks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listNetworks();
  // TODO: Handle 'response' of type ListNetworksResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListNetworksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listNetworks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListNetworksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listNetworks(request)`

- **OnSuccess**: <code>[ListNetworksResponse](src/models/list-networks-response.ts)</code>
- **OnError**: throws <code>[Prod.ListNetworksError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listNetworks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListNetworksResponse, Prod.ListNetworksError&gt;</code>, with `result.value` of type <code>[ListNetworksResponse](src/models/list-networks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOfferings(request?: Prod.ListOfferingsRequest, options?: RequestOptions): ApiPromise&lt;ListOfferingsResponse, Prod.ListOfferingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List offerings available for purchase.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listOfferings();
  // TODO: Handle 'response' of type ListOfferingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListOfferingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listOfferings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOfferingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelClass?</code> | <code>string</code> | Filter by channel class, 'STANDARD' or 'SINGLE_PIPELINE' |
| <code>channelConfiguration?</code> | <code>string</code> | Filter to offerings that match the configuration of an existing channel, e.g. '2345678' (a channel ID) |
| <code>codec?</code> | <code>string</code> | Filter by codec, 'AVC', 'HEVC', 'MPEG2', 'AUDIO', 'LINK', or 'AV1' |
| <code>duration?</code> | <code>string</code> | Filter by offering duration, e.g. '12' |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>maximumBitrate?</code> | <code>string</code> | Filter by bitrate, 'MAX_10_MBPS', 'MAX_20_MBPS', or 'MAX_50_MBPS' |
| <code>maximumFramerate?</code> | <code>string</code> | Filter by framerate, 'MAX_30_FPS' or 'MAX_60_FPS' |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>resolution?</code> | <code>string</code> | Filter by resolution, 'SD', 'HD', 'FHD', or 'UHD' |
| <code>resourceType?</code> | <code>string</code> | Filter by resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL' |
| <code>specialFeature?</code> | <code>string</code> | Filter by special feature, 'ADVANCED_AUDIO' or 'AUDIO_NORMALIZATION' |
| <code>videoQuality?</code> | <code>string</code> | Filter by video quality, 'STANDARD', 'ENHANCED', or 'PREMIUM' |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listOfferings(request)`

- **OnSuccess**: <code>[ListOfferingsResponse](src/models/list-offerings-response.ts)</code>
- **OnError**: throws <code>[Prod.ListOfferingsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listOfferings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOfferingsResponse, Prod.ListOfferingsError&gt;</code>, with `result.value` of type <code>[ListOfferingsResponse](src/models/list-offerings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReservations(request?: Prod.ListReservationsRequest, options?: RequestOptions): ApiPromise&lt;ListReservationsResponse, Prod.ListReservationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List purchased reservations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listReservations();
  // TODO: Handle 'response' of type ListReservationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListReservationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listReservations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReservationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelClass?</code> | <code>string</code> | Filter by channel class, 'STANDARD' or 'SINGLE_PIPELINE' |
| <code>codec?</code> | <code>string</code> | Filter by codec, 'AVC', 'HEVC', 'MPEG2', 'AUDIO', 'LINK', or 'AV1' |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>maximumBitrate?</code> | <code>string</code> | Filter by bitrate, 'MAX_10_MBPS', 'MAX_20_MBPS', or 'MAX_50_MBPS' |
| <code>maximumFramerate?</code> | <code>string</code> | Filter by framerate, 'MAX_30_FPS' or 'MAX_60_FPS' |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>resolution?</code> | <code>string</code> | Filter by resolution, 'SD', 'HD', 'FHD', or 'UHD' |
| <code>resourceType?</code> | <code>string</code> | Filter by resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL' |
| <code>specialFeature?</code> | <code>string</code> | Filter by special feature, 'ADVANCED_AUDIO' or 'AUDIO_NORMALIZATION' |
| <code>videoQuality?</code> | <code>string</code> | Filter by video quality, 'STANDARD', 'ENHANCED', or 'PREMIUM' |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listReservations(request)`

- **OnSuccess**: <code>[ListReservationsResponse](src/models/list-reservations-response.ts)</code>
- **OnError**: throws <code>[Prod.ListReservationsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listReservations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReservationsResponse, Prod.ListReservationsError&gt;</code>, with `result.value` of type <code>[ListReservationsResponse](src/models/list-reservations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSdiSources(request?: Prod.ListSdiSourcesRequest, options?: RequestOptions): ApiPromise&lt;ListSdiSourcesResponse, Prod.ListSdiSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all the SdiSources in the AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listSdiSources();
  // TODO: Handle 'response' of type ListSdiSourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListSdiSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listSdiSources().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSdiSourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listSdiSources(request)`

- **OnSuccess**: <code>[ListSdiSourcesResponse](src/models/list-sdi-sources-response.ts)</code>
- **OnError**: throws <code>[Prod.ListSdiSourcesError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listSdiSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSdiSourcesResponse, Prod.ListSdiSourcesError&gt;</code>, with `result.value` of type <code>[ListSdiSourcesResponse](src/models/list-sdi-sources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSignalMaps(request?: Prod.ListSignalMapsRequest, options?: RequestOptions): ApiPromise&lt;ListSignalMapsResponse, Prod.ListSignalMapsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists signal maps.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listSignalMaps();
  // TODO: Handle 'response' of type ListSignalMapsResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListSignalMapsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listSignalMaps().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSignalMapsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cloudWatchAlarmTemplateGroupIdentifier?</code> | <code>string</code> | A cloudwatch alarm template group's identifier. Can be either be its id or current name. |
| <code>eventBridgeRuleTemplateGroupIdentifier?</code> | <code>string</code> | An eventbridge rule template group's identifier. Can be either be its id or current name. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next set of results in paginated list responses. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listSignalMaps(request)`

- **OnSuccess**: <code>[ListSignalMapsResponse](src/models/list-signal-maps-response.ts)</code>
- **OnError**: throws <code>[Prod.ListSignalMapsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listSignalMaps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSignalMapsResponse, Prod.ListSignalMapsError&gt;</code>, with `result.value` of type <code>[ListSignalMapsResponse](src/models/list-signal-maps-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Prod.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Prod.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Produces list of tags that have been created for a resource

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Prod.ListTagsForResourceError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Prod.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVersions(options?: RequestOptions): ApiPromise&lt;ListVersionsResponse, Prod.ListVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an array of all the encoder engine versions that are available in this AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.listVersions();
  // TODO: Handle 'response' of type ListVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.ListVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.listVersions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.listVersions()`

- **OnSuccess**: <code>[ListVersionsResponse](src/models/list-versions-response.ts)</code>
- **OnError**: throws <code>[Prod.ListVersionsError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.listVersions().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVersionsResponse, Prod.ListVersionsError&gt;</code>, with `result.value` of type <code>[ListVersionsResponse](src/models/list-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>purchaseOffering2(request: Prod.PurchaseOffering2Request, options?: RequestOptions): ApiPromise&lt;PurchaseOfferingResponse, Prod.PurchaseOffering2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Purchase an offering and create a reservation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.purchaseOffering2({ offeringId: "some example string" });
  // TODO: Handle 'response' of type PurchaseOfferingResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.PurchaseOffering2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.purchaseOffering2({ offeringId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PurchaseOfferingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offeringId</code> | <code>string</code> | Offering to purchase, e.g. '87654321' |
| <code>body?</code> | <code>[ProdOfferingsPurchaseRequest](src/models/prod-offerings-purchase-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.purchaseOffering2(request)`

- **OnSuccess**: <code>[PurchaseOfferingResponse](src/models/purchase-offering-response.ts)</code>
- **OnError**: throws <code>[Prod.PurchaseOffering2Error](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.purchaseOffering2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PurchaseOfferingResponse, Prod.PurchaseOffering2Error&gt;</code>, with `result.value` of type <code>[PurchaseOfferingResponse](src/models/purchase-offering-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootInputDevice2(request: Prod.RebootInputDevice2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Prod.RebootInputDevice2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Send a reboot command to the specified input device. The device will begin rebooting within a few seconds of sending the command. When the reboot is complete, the device’s connection status will change to connected.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.rebootInputDevice2({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Prod.RebootInputDevice2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.rebootInputDevice2({ inputDeviceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to reboot. For example, hd-123456789abcdef. |
| <code>body?</code> | <code>[ProdInputDevicesRebootRequest](src/models/prod-input-devices-reboot-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.rebootInputDevice2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Prod.RebootInputDevice2Error](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.rebootInputDevice2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Prod.RebootInputDevice2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectInputDeviceTransfer2(request: Prod.RejectInputDeviceTransfer2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Prod.RejectInputDeviceTransfer2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reject the transfer of the specified input device to your AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.rejectInputDeviceTransfer2({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Prod.RejectInputDeviceTransfer2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .rejectInputDeviceTransfer2({ inputDeviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to reject. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.rejectInputDeviceTransfer2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Prod.RejectInputDeviceTransfer2Error](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.rejectInputDeviceTransfer2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Prod.RejectInputDeviceTransfer2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startChannel(request: Prod.StartChannelRequest, options?: RequestOptions): ApiPromise&lt;StartChannelResponse, Prod.StartChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an existing channel

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.startChannel({ channelId: "some example string" });
  // TODO: Handle 'response' of type StartChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.StartChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.startChannel({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | A request to start a channel |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.startChannel(request)`

- **OnSuccess**: <code>[StartChannelResponse](src/models/start-channel-response.ts)</code>
- **OnError**: throws <code>[Prod.StartChannelError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.startChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartChannelResponse, Prod.StartChannelError&gt;</code>, with `result.value` of type <code>[StartChannelResponse](src/models/start-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startInputDeviceMaintenanceWindow2(request: Prod.StartInputDeviceMaintenanceWindow2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Prod.StartInputDeviceMaintenanceWindow2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start a maintenance window for the specified input device. Starting a maintenance window will give the device up to two hours to install software. If the device was streaming prior to the maintenance, it will resume streaming when the software is fully installed. Devices automatically install updates while they are powered on and their MediaLive channels are stopped. A maintenance window allows you to update a device without having to stop MediaLive channels that use the device. The device must remain powered on and connected to the internet for the duration of the maintenance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.startInputDeviceMaintenanceWindow2({
    inputDeviceId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Prod.StartInputDeviceMaintenanceWindow2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .startInputDeviceMaintenanceWindow2({ inputDeviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to start a maintenance window for. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.startInputDeviceMaintenanceWindow2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Prod.StartInputDeviceMaintenanceWindow2Error](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.startInputDeviceMaintenanceWindow2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Prod.StartInputDeviceMaintenanceWindow2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMultiplex(request: Prod.StartMultiplexRequest, options?: RequestOptions): ApiPromise&lt;StartMultiplexResponse, Prod.StartMultiplexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start (run) the multiplex. Starting the multiplex does not start the channels. You must explicitly start each channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.startMultiplex({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type StartMultiplexResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.StartMultiplexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.startMultiplex({ multiplexId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartMultiplexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.startMultiplex(request)`

- **OnSuccess**: <code>[StartMultiplexResponse](src/models/start-multiplex-response.ts)</code>
- **OnError**: throws <code>[Prod.StartMultiplexError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.startMultiplex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartMultiplexResponse, Prod.StartMultiplexError&gt;</code>, with `result.value` of type <code>[StartMultiplexResponse](src/models/start-multiplex-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startUpdateSignalMap(request: Prod.StartUpdateSignalMapRequest, options?: RequestOptions): ApiPromise&lt;StartUpdateSignalMapResponse, Prod.StartUpdateSignalMapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates an update for the specified signal map. Will discover a new signal map if a changed discoveryEntryPointArn is provided.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.startUpdateSignalMap({ identifier: "some example string" });
  // TODO: Handle 'response' of type StartUpdateSignalMapResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.StartUpdateSignalMapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.startUpdateSignalMap({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartUpdateSignalMapResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A signal map's identifier. Can be either be its id or current name. |
| <code>body?</code> | <code>[ProdSignalMapsRequestStartUpdateSignalMap](src/models/prod-signal-maps-request-start-update-signal-map.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.startUpdateSignalMap(request)`

- **OnSuccess**: <code>[StartUpdateSignalMapResponse](src/models/start-update-signal-map-response.ts)</code>
- **OnError**: throws <code>[Prod.StartUpdateSignalMapError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.startUpdateSignalMap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartUpdateSignalMapResponse, Prod.StartUpdateSignalMapError&gt;</code>, with `result.value` of type <code>[StartUpdateSignalMapResponse](src/models/start-update-signal-map-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopChannel(request: Prod.StopChannelRequest, options?: RequestOptions): ApiPromise&lt;StopChannelResponse, Prod.StopChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a running channel

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.stopChannel({ channelId: "some example string" });
  // TODO: Handle 'response' of type StopChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.StopChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.stopChannel({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | A request to stop a running channel |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.stopChannel(request)`

- **OnSuccess**: <code>[StopChannelResponse](src/models/stop-channel-response.ts)</code>
- **OnError**: throws <code>[Prod.StopChannelError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.stopChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopChannelResponse, Prod.StopChannelError&gt;</code>, with `result.value` of type <code>[StopChannelResponse](src/models/stop-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopMultiplex(request: Prod.StopMultiplexRequest, options?: RequestOptions): ApiPromise&lt;StopMultiplexResponse, Prod.StopMultiplexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a running multiplex. If the multiplex isn't running, this action has no effect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.stopMultiplex({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type StopMultiplexResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.StopMultiplexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.stopMultiplex({ multiplexId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopMultiplexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.stopMultiplex(request)`

- **OnSuccess**: <code>[StopMultiplexResponse](src/models/stop-multiplex-response.ts)</code>
- **OnError**: throws <code>[Prod.StopMultiplexError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.stopMultiplex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopMultiplexResponse, Prod.StopMultiplexError&gt;</code>, with `result.value` of type <code>[StopMultiplexResponse](src/models/stop-multiplex-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>transferInputDevice2(request: Prod.TransferInputDevice2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Prod.TransferInputDevice2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start an input device transfer to another AWS account. After you make the request, the other account must accept or reject the transfer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.transferInputDevice2({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Prod.TransferInputDevice2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.transferInputDevice2({ inputDeviceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of this input device. For example, hd-123456789abcdef. |
| <code>body?</code> | <code>[ProdInputDevicesTransferRequest](src/models/prod-input-devices-transfer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.transferInputDevice2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Prod.TransferInputDevice2Error](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.transferInputDevice2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Prod.TransferInputDevice2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccountConfiguration(request?: Prod.UpdateAccountConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateAccountConfigurationResponse, Prod.UpdateAccountConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update account configuration

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateAccountConfiguration();
  // TODO: Handle 'response' of type UpdateAccountConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateAccountConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.updateAccountConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAccountConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeAccountConfigurationResponse](src/models/describe-account-configuration-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateAccountConfiguration(request)`

- **OnSuccess**: <code>[UpdateAccountConfigurationResponse](src/models/update-account-configuration-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateAccountConfigurationError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateAccountConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAccountConfigurationResponse, Prod.UpdateAccountConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateAccountConfigurationResponse](src/models/update-account-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateChannel(request: Prod.UpdateChannelRequest, options?: RequestOptions): ApiPromise&lt;UpdateChannelResponse, Prod.UpdateChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateChannel({ channelId: "some example string" });
  // TODO: Handle 'response' of type UpdateChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.updateChannel({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | channel ID |
| <code>body?</code> | <code>[ProdChannelsRequestUpdateChannel](src/models/prod-channels-request-update-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateChannel(request)`

- **OnSuccess**: <code>[UpdateChannelResponse](src/models/update-channel-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateChannelError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateChannelResponse, Prod.UpdateChannelError&gt;</code>, with `result.value` of type <code>[UpdateChannelResponse](src/models/update-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateChannelClass2(request: Prod.UpdateChannelClass2Request, options?: RequestOptions): ApiPromise&lt;UpdateChannelClassResponse, Prod.UpdateChannelClass2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the class of the channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateChannelClass2({ channelId: "some example string" });
  // TODO: Handle 'response' of type UpdateChannelClassResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateChannelClass2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.updateChannelClass2({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateChannelClassResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | Channel Id of the channel whose class should be updated. |
| <code>body?</code> | <code>[ProdChannelsChannelClassRequest](src/models/prod-channels-channel-class-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateChannelClass2(request)`

- **OnSuccess**: <code>[UpdateChannelClassResponse](src/models/update-channel-class-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateChannelClass2Error](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateChannelClass2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateChannelClassResponse, Prod.UpdateChannelClass2Error&gt;</code>, with `result.value` of type <code>[UpdateChannelClassResponse](src/models/update-channel-class-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCloudWatchAlarmTemplate(request: Prod.UpdateCloudWatchAlarmTemplateRequest, options?: RequestOptions): ApiPromise&lt;UpdateCloudWatchAlarmTemplateResponse, Prod.UpdateCloudWatchAlarmTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified cloudwatch alarm template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateCloudWatchAlarmTemplate({ identifier: "some example string" });
  // TODO: Handle 'response' of type UpdateCloudWatchAlarmTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateCloudWatchAlarmTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .updateCloudWatchAlarmTemplate({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCloudWatchAlarmTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A cloudwatch alarm template's identifier. Can be either be its id or current name. |
| <code>body?</code> | <code>[ProdCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplate](src/models/prod-cloudwatch-alarm-templates-request-update-cloud-watch-alarm-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateCloudWatchAlarmTemplate(request)`

- **OnSuccess**: <code>[UpdateCloudWatchAlarmTemplateResponse](src/models/update-cloud-watch-alarm-template-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateCloudWatchAlarmTemplateError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateCloudWatchAlarmTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCloudWatchAlarmTemplateResponse, Prod.UpdateCloudWatchAlarmTemplateError&gt;</code>, with `result.value` of type <code>[UpdateCloudWatchAlarmTemplateResponse](src/models/update-cloud-watch-alarm-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCloudWatchAlarmTemplateGroup(request: Prod.UpdateCloudWatchAlarmTemplateGroupRequest, options?: RequestOptions): ApiPromise&lt;UpdateCloudWatchAlarmTemplateGroupResponse, Prod.UpdateCloudWatchAlarmTemplateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified cloudwatch alarm template group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateCloudWatchAlarmTemplateGroup({
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateCloudWatchAlarmTemplateGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateCloudWatchAlarmTemplateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .updateCloudWatchAlarmTemplateGroup({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCloudWatchAlarmTemplateGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A cloudwatch alarm template group's identifier. Can be either be its id or current name. |
| <code>body?</code> | <code>[ProdCloudwatchAlarmTemplateGroupsRequestUpdateCloudWatchAlarmTemplateGroup](src/models/prod-cloudwatch-alarm-template-groups-request-update-cloud-watch-alarm-template-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateCloudWatchAlarmTemplateGroup(request)`

- **OnSuccess**: <code>[UpdateCloudWatchAlarmTemplateGroupResponse](src/models/update-cloud-watch-alarm-template-group-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateCloudWatchAlarmTemplateGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateCloudWatchAlarmTemplateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCloudWatchAlarmTemplateGroupResponse, Prod.UpdateCloudWatchAlarmTemplateGroupError&gt;</code>, with `result.value` of type <code>[UpdateCloudWatchAlarmTemplateGroupResponse](src/models/update-cloud-watch-alarm-template-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCluster(request: Prod.UpdateClusterRequest, options?: RequestOptions): ApiPromise&lt;UpdateClusterResponse, Prod.UpdateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Change the settings for a Cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateCluster({ clusterId: "some example string" });
  // TODO: Handle 'response' of type UpdateClusterResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.updateCluster({ clusterId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateClusterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clusterId</code> | <code>string</code> | The ID of the cluster |
| <code>body?</code> | <code>[ProdClustersRequestUpdateCluster](src/models/prod-clusters-request-update-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateCluster(request)`

- **OnSuccess**: <code>[UpdateClusterResponse](src/models/update-cluster-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateClusterError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateClusterResponse, Prod.UpdateClusterError&gt;</code>, with `result.value` of type <code>[UpdateClusterResponse](src/models/update-cluster-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEventBridgeRuleTemplate(request: Prod.UpdateEventBridgeRuleTemplateRequest, options?: RequestOptions): ApiPromise&lt;UpdateEventBridgeRuleTemplateResponse, Prod.UpdateEventBridgeRuleTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified eventbridge rule template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateEventBridgeRuleTemplate({ identifier: "some example string" });
  // TODO: Handle 'response' of type UpdateEventBridgeRuleTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateEventBridgeRuleTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .updateEventBridgeRuleTemplate({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEventBridgeRuleTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An eventbridge rule template's identifier. Can be either be its id or current name. |
| <code>body?</code> | <code>[ProdEventbridgeRuleTemplatesRequestUpdateEventBridgeRuleTemplate](src/models/prod-eventbridge-rule-templates-request-update-event-bridge-rule-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateEventBridgeRuleTemplate(request)`

- **OnSuccess**: <code>[UpdateEventBridgeRuleTemplateResponse](src/models/update-event-bridge-rule-template-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateEventBridgeRuleTemplateError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateEventBridgeRuleTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEventBridgeRuleTemplateResponse, Prod.UpdateEventBridgeRuleTemplateError&gt;</code>, with `result.value` of type <code>[UpdateEventBridgeRuleTemplateResponse](src/models/update-event-bridge-rule-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEventBridgeRuleTemplateGroup(request: Prod.UpdateEventBridgeRuleTemplateGroupRequest, options?: RequestOptions): ApiPromise&lt;UpdateEventBridgeRuleTemplateGroupResponse, Prod.UpdateEventBridgeRuleTemplateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified eventbridge rule template group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateEventBridgeRuleTemplateGroup({
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateEventBridgeRuleTemplateGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateEventBridgeRuleTemplateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .updateEventBridgeRuleTemplateGroup({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEventBridgeRuleTemplateGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An eventbridge rule template group's identifier. Can be either be its id or current name. |
| <code>body?</code> | <code>[ProdEventbridgeRuleTemplateGroupsRequestUpdateEventBridgeRuleTemplateGroup](src/models/prod-eventbridge-rule-template-groups-request-update-event-bridge-rule-template-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateEventBridgeRuleTemplateGroup(request)`

- **OnSuccess**: <code>[UpdateEventBridgeRuleTemplateGroupResponse](src/models/update-event-bridge-rule-template-group-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateEventBridgeRuleTemplateGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateEventBridgeRuleTemplateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEventBridgeRuleTemplateGroupResponse, Prod.UpdateEventBridgeRuleTemplateGroupError&gt;</code>, with `result.value` of type <code>[UpdateEventBridgeRuleTemplateGroupResponse](src/models/update-event-bridge-rule-template-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInput(request: Prod.UpdateInputRequest, options?: RequestOptions): ApiPromise&lt;UpdateInputResponse, Prod.UpdateInputError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an input.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateInput({ inputId: "some example string" });
  // TODO: Handle 'response' of type UpdateInputResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateInputError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.updateInput({ inputId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateInputResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputId</code> | <code>string</code> | Unique ID of the input. |
| <code>body?</code> | <code>[ProdInputsRequestUpdateInput](src/models/prod-inputs-request-update-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateInput(request)`

- **OnSuccess**: <code>[UpdateInputResponse](src/models/update-input-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateInputError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateInput(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateInputResponse, Prod.UpdateInputError&gt;</code>, with `result.value` of type <code>[UpdateInputResponse](src/models/update-input-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInputDevice(request: Prod.UpdateInputDeviceRequest, options?: RequestOptions): ApiPromise&lt;UpdateInputDeviceResponse, Prod.UpdateInputDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the parameters for the input device.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateInputDevice({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type UpdateInputDeviceResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateInputDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.updateInputDevice({ inputDeviceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateInputDeviceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device. For example, hd-123456789abcdef. |
| <code>body?</code> | <code>[ProdInputDevicesRequest](src/models/prod-input-devices-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateInputDevice(request)`

- **OnSuccess**: <code>[UpdateInputDeviceResponse](src/models/update-input-device-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateInputDeviceError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateInputDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateInputDeviceResponse, Prod.UpdateInputDeviceError&gt;</code>, with `result.value` of type <code>[UpdateInputDeviceResponse](src/models/update-input-device-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInputSecurityGroup(request: Prod.UpdateInputSecurityGroupRequest, options?: RequestOptions): ApiPromise&lt;UpdateInputSecurityGroupResponse, Prod.UpdateInputSecurityGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an Input Security Group's Whilelists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateInputSecurityGroup({
    inputSecurityGroupId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateInputSecurityGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateInputSecurityGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .updateInputSecurityGroup({ inputSecurityGroupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateInputSecurityGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputSecurityGroupId</code> | <code>string</code> | The id of the Input Security Group to update. |
| <code>body?</code> | <code>[ProdInputSecurityGroupsRequest](src/models/prod-input-security-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateInputSecurityGroup(request)`

- **OnSuccess**: <code>[UpdateInputSecurityGroupResponse](src/models/update-input-security-group-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateInputSecurityGroupError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateInputSecurityGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateInputSecurityGroupResponse, Prod.UpdateInputSecurityGroupError&gt;</code>, with `result.value` of type <code>[UpdateInputSecurityGroupResponse](src/models/update-input-security-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMultiplex(request: Prod.UpdateMultiplexRequest, options?: RequestOptions): ApiPromise&lt;UpdateMultiplexResponse, Prod.UpdateMultiplexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateMultiplex({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type UpdateMultiplexResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateMultiplexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.updateMultiplex({ multiplexId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateMultiplexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | ID of the multiplex to update. |
| <code>body?</code> | <code>[ProdMultiplexesRequestUpdateMultiplex](src/models/prod-multiplexes-request-update-multiplex.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateMultiplex(request)`

- **OnSuccess**: <code>[UpdateMultiplexResponse](src/models/update-multiplex-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateMultiplexError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateMultiplex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateMultiplexResponse, Prod.UpdateMultiplexError&gt;</code>, with `result.value` of type <code>[UpdateMultiplexResponse](src/models/update-multiplex-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMultiplexProgram(request: Prod.UpdateMultiplexProgramRequest, options?: RequestOptions): ApiPromise&lt;UpdateMultiplexProgramResponse, Prod.UpdateMultiplexProgramError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a program in a multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateMultiplexProgram({
    multiplexId: "some example string",
    programName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateMultiplexProgramResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateMultiplexProgramError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod
  .updateMultiplexProgram({ multiplexId: "some example string", programName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateMultiplexProgramResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex of the program to update. |
| <code>programName</code> | <code>string</code> | The name of the program to update. |
| <code>body?</code> | <code>[ProdMultiplexesProgramsRequestUpdateMultiplexProgram](src/models/prod-multiplexes-programs-request-update-multiplex-program.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateMultiplexProgram(request)`

- **OnSuccess**: <code>[UpdateMultiplexProgramResponse](src/models/update-multiplex-program-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateMultiplexProgramError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateMultiplexProgram(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateMultiplexProgramResponse, Prod.UpdateMultiplexProgramError&gt;</code>, with `result.value` of type <code>[UpdateMultiplexProgramResponse](src/models/update-multiplex-program-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNetwork(request: Prod.UpdateNetworkRequest, options?: RequestOptions): ApiPromise&lt;UpdateNetworkResponse, Prod.UpdateNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Change the settings for a Network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateNetwork({ networkId: "some example string" });
  // TODO: Handle 'response' of type UpdateNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.updateNetwork({ networkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>networkId</code> | <code>string</code> | The ID of the network |
| <code>body?</code> | <code>[ProdNetworksRequestUpdateNetwork](src/models/prod-networks-request-update-network.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateNetwork(request)`

- **OnSuccess**: <code>[UpdateNetworkResponse](src/models/update-network-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateNetworkError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateNetworkResponse, Prod.UpdateNetworkError&gt;</code>, with `result.value` of type <code>[UpdateNetworkResponse](src/models/update-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateReservation(request: Prod.UpdateReservationRequest, options?: RequestOptions): ApiPromise&lt;UpdateReservationResponse, Prod.UpdateReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update reservation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateReservation({ reservationId: "some example string" });
  // TODO: Handle 'response' of type UpdateReservationResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.updateReservation({ reservationId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateReservationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reservationId</code> | <code>string</code> | Unique reservation ID, e.g. '1234567' |
| <code>body?</code> | <code>[ProdReservationsRequest](src/models/prod-reservations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateReservation(request)`

- **OnSuccess**: <code>[UpdateReservationResponse](src/models/update-reservation-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateReservationError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateReservationResponse, Prod.UpdateReservationError&gt;</code>, with `result.value` of type <code>[UpdateReservationResponse](src/models/update-reservation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSdiSource(request: Prod.UpdateSdiSourceRequest, options?: RequestOptions): ApiPromise&lt;UpdateSdiSourceResponse, Prod.UpdateSdiSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Change some of the settings in an SdiSource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.prod.updateSdiSource({ sdiSourceId: "some example string" });
  // TODO: Handle 'response' of type UpdateSdiSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Prod.UpdateSdiSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.prod.updateSdiSource({ sdiSourceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSdiSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sdiSourceId</code> | <code>string</code> | The ID of the SdiSource |
| <code>body?</code> | <code>[ProdSdiSourcesRequestUpdateSdiSource](src/models/prod-sdi-sources-request-update-sdi-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.prod.updateSdiSource(request)`

- **OnSuccess**: <code>[UpdateSdiSourceResponse](src/models/update-sdi-source-response.ts)</code>
- **OnError**: throws <code>[Prod.UpdateSdiSourceError](src/resources/prod.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.prod.updateSdiSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSdiSourceResponse, Prod.UpdateSdiSourceError&gt;</code>, with `result.value` of type <code>[UpdateSdiSourceResponse](src/models/update-sdi-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Programs

> Source: [Programs](src/resources/programs.ts)

<details>
<summary><code>createMultiplexProgram2(request: Programs.CreateMultiplexProgram2Request, options?: RequestOptions): ApiPromise&lt;CreateMultiplexProgramResponse, Programs.CreateMultiplexProgram2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new program in the multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.programs.createMultiplexProgram2({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type CreateMultiplexProgramResponse
} catch (err) {
  // TODO: Handle 'err' of type Programs.CreateMultiplexProgram2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.programs
  .createMultiplexProgram2({ multiplexId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMultiplexProgramResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | ID of the multiplex where the program is to be created. |
| <code>body?</code> | <code>[ProdMultiplexesProgramsRequest](src/models/prod-multiplexes-programs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.programs.createMultiplexProgram2(request)`

- **OnSuccess**: <code>[CreateMultiplexProgramResponse](src/models/create-multiplex-program-response.ts)</code>
- **OnError**: throws <code>[Programs.CreateMultiplexProgram2Error](src/resources/programs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.programs.createMultiplexProgram2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMultiplexProgramResponse, Programs.CreateMultiplexProgram2Error&gt;</code>, with `result.value` of type <code>[CreateMultiplexProgramResponse](src/models/create-multiplex-program-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMultiplexProgram2(request: Programs.DeleteMultiplexProgram2Request, options?: RequestOptions): ApiPromise&lt;DeleteMultiplexProgramResponse, Programs.DeleteMultiplexProgram2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a program from a multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.programs.deleteMultiplexProgram2({
    multiplexId: "some example string",
    programName: "some example string",
  });
  // TODO: Handle 'response' of type DeleteMultiplexProgramResponse
} catch (err) {
  // TODO: Handle 'err' of type Programs.DeleteMultiplexProgram2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.programs
  .deleteMultiplexProgram2({ multiplexId: "some example string", programName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteMultiplexProgramResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex that the program belongs to. |
| <code>programName</code> | <code>string</code> | The multiplex program name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.programs.deleteMultiplexProgram2(request)`

- **OnSuccess**: <code>[DeleteMultiplexProgramResponse](src/models/delete-multiplex-program-response.ts)</code>
- **OnError**: throws <code>[Programs.DeleteMultiplexProgram2Error](src/resources/programs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.programs.deleteMultiplexProgram2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteMultiplexProgramResponse, Programs.DeleteMultiplexProgram2Error&gt;</code>, with `result.value` of type <code>[DeleteMultiplexProgramResponse](src/models/delete-multiplex-program-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMultiplexProgram2(request: Programs.DescribeMultiplexProgram2Request, options?: RequestOptions): ApiPromise&lt;DescribeMultiplexProgramResponse, Programs.DescribeMultiplexProgram2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the details for a program in a multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.programs.describeMultiplexProgram2({
    multiplexId: "some example string",
    programName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeMultiplexProgramResponse
} catch (err) {
  // TODO: Handle 'err' of type Programs.DescribeMultiplexProgram2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.programs
  .describeMultiplexProgram2({ multiplexId: "some example string", programName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeMultiplexProgramResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex that the program belongs to. |
| <code>programName</code> | <code>string</code> | The name of the program. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.programs.describeMultiplexProgram2(request)`

- **OnSuccess**: <code>[DescribeMultiplexProgramResponse](src/models/describe-multiplex-program-response.ts)</code>
- **OnError**: throws <code>[Programs.DescribeMultiplexProgram2Error](src/resources/programs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.programs.describeMultiplexProgram2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeMultiplexProgramResponse, Programs.DescribeMultiplexProgram2Error&gt;</code>, with `result.value` of type <code>[DescribeMultiplexProgramResponse](src/models/describe-multiplex-program-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMultiplexPrograms2(request: Programs.ListMultiplexPrograms2Request, options?: RequestOptions): ApiPromise&lt;ListMultiplexProgramsResponse, Programs.ListMultiplexPrograms2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the programs that currently exist for a specific multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.programs.listMultiplexPrograms2({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type ListMultiplexProgramsResponse
} catch (err) {
  // TODO: Handle 'err' of type Programs.ListMultiplexPrograms2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.programs
  .listMultiplexPrograms2({ multiplexId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMultiplexProgramsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex that the programs belong to. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to return. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.programs.listMultiplexPrograms2(request)`

- **OnSuccess**: <code>[ListMultiplexProgramsResponse](src/models/list-multiplex-programs-response.ts)</code>
- **OnError**: throws <code>[Programs.ListMultiplexPrograms2Error](src/resources/programs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.programs.listMultiplexPrograms2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMultiplexProgramsResponse, Programs.ListMultiplexPrograms2Error&gt;</code>, with `result.value` of type <code>[ListMultiplexProgramsResponse](src/models/list-multiplex-programs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMultiplexProgram2(request: Programs.UpdateMultiplexProgram2Request, options?: RequestOptions): ApiPromise&lt;UpdateMultiplexProgramResponse, Programs.UpdateMultiplexProgram2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a program in a multiplex.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.programs.updateMultiplexProgram2({
    multiplexId: "some example string",
    programName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateMultiplexProgramResponse
} catch (err) {
  // TODO: Handle 'err' of type Programs.UpdateMultiplexProgram2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.programs
  .updateMultiplexProgram2({ multiplexId: "some example string", programName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateMultiplexProgramResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex of the program to update. |
| <code>programName</code> | <code>string</code> | The name of the program to update. |
| <code>body?</code> | <code>[ProdMultiplexesProgramsRequestUpdateMultiplexProgram](src/models/prod-multiplexes-programs-request-update-multiplex-program.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.programs.updateMultiplexProgram2(request)`

- **OnSuccess**: <code>[UpdateMultiplexProgramResponse](src/models/update-multiplex-program-response.ts)</code>
- **OnError**: throws <code>[Programs.UpdateMultiplexProgram2Error](src/resources/programs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.programs.updateMultiplexProgram2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateMultiplexProgramResponse, Programs.UpdateMultiplexProgram2Error&gt;</code>, with `result.value` of type <code>[UpdateMultiplexProgramResponse](src/models/update-multiplex-program-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Schedule

> Source: [Schedule](src/resources/schedule.ts)

<details>
<summary><code>batchUpdateSchedule2(request: Schedule.BatchUpdateSchedule2Request, options?: RequestOptions): ApiPromise&lt;BatchUpdateScheduleResponse, Schedule.BatchUpdateSchedule2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a channel schedule

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedule.batchUpdateSchedule2({ channelId: "some example string" });
  // TODO: Handle 'response' of type BatchUpdateScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type Schedule.BatchUpdateSchedule2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedule.batchUpdateSchedule2({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchUpdateScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | Id of the channel whose schedule is being updated. |
| <code>body?</code> | <code>[ProdChannelsScheduleRequest](src/models/prod-channels-schedule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedule.batchUpdateSchedule2(request)`

- **OnSuccess**: <code>[BatchUpdateScheduleResponse](src/models/batch-update-schedule-response.ts)</code>
- **OnError**: throws <code>[Schedule.BatchUpdateSchedule2Error](src/resources/schedule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedule.batchUpdateSchedule2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchUpdateScheduleResponse, Schedule.BatchUpdateSchedule2Error&gt;</code>, with `result.value` of type <code>[BatchUpdateScheduleResponse](src/models/batch-update-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSchedule2(request: Schedule.DeleteSchedule2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Schedule.DeleteSchedule2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete all schedule actions on a channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedule.deleteSchedule2({ channelId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Schedule.DeleteSchedule2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedule.deleteSchedule2({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | Id of the channel whose schedule is being deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedule.deleteSchedule2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Schedule.DeleteSchedule2Error](src/resources/schedule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedule.deleteSchedule2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Schedule.DeleteSchedule2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSchedule2(request: Schedule.DescribeSchedule2Request, options?: RequestOptions): ApiPromise&lt;DescribeScheduleResponse, Schedule.DescribeSchedule2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a channel schedule

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedule.describeSchedule2({ channelId: "some example string" });
  // TODO: Handle 'response' of type DescribeScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type Schedule.DescribeSchedule2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedule.describeSchedule2({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | Id of the channel whose schedule is being updated. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedule.describeSchedule2(request)`

- **OnSuccess**: <code>[DescribeScheduleResponse](src/models/describe-schedule-response.ts)</code>
- **OnError**: throws <code>[Schedule.DescribeSchedule2Error](src/resources/schedule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedule.describeSchedule2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeScheduleResponse, Schedule.DescribeSchedule2Error&gt;</code>, with `result.value` of type <code>[DescribeScheduleResponse](src/models/describe-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Start

> Source: [Start](src/resources/start.ts)

<details>
<summary><code>startChannel2(request: Start.StartChannel2Request, options?: RequestOptions): ApiPromise&lt;StartChannelResponseAwsElementalMediaLiveStartApi, Start.StartChannel2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an existing channel

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.start.startChannel2({ channelId: "some example string" });
  // TODO: Handle 'response' of type StartChannelResponseAwsElementalMediaLiveStartApi
} catch (err) {
  // TODO: Handle 'err' of type Start.StartChannel2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.start.startChannel2({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartChannelResponseAwsElementalMediaLiveStartApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | A request to start a channel |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.start.startChannel2(request)`

- **OnSuccess**: <code>[StartChannelResponseAwsElementalMediaLiveStartApi](src/models/start-channel-response-aws-elemental-media-live-start-api.ts)</code>
- **OnError**: throws <code>[Start.StartChannel2Error](src/resources/start.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.start.startChannel2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartChannelResponseAwsElementalMediaLiveStartApi, Start.StartChannel2Error&gt;</code>, with `result.value` of type <code>[StartChannelResponseAwsElementalMediaLiveStartApi](src/models/start-channel-response-aws-elemental-media-live-start-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startInputDevice(request: Start.StartInputDeviceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Start.StartInputDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start an input device that is attached to a MediaConnect flow. (There is no need to start a device that is attached to a MediaLive input; MediaLive starts the device when the channel starts.)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.start.startInputDevice({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Start.StartInputDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.start.startInputDevice({ inputDeviceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to start. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.start.startInputDevice(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Start.StartInputDeviceError](src/resources/start.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.start.startInputDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Start.StartInputDeviceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMultiplex2(request: Start.StartMultiplex2Request, options?: RequestOptions): ApiPromise&lt;StartMultiplexResponseAwsElementalMediaLiveStartApi, Start.StartMultiplex2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start (run) the multiplex. Starting the multiplex does not start the channels. You must explicitly start each channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.start.startMultiplex2({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type StartMultiplexResponseAwsElementalMediaLiveStartApi
} catch (err) {
  // TODO: Handle 'err' of type Start.StartMultiplex2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.start.startMultiplex2({ multiplexId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartMultiplexResponseAwsElementalMediaLiveStartApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.start.startMultiplex2(request)`

- **OnSuccess**: <code>[StartMultiplexResponseAwsElementalMediaLiveStartApi](src/models/start-multiplex-response-aws-elemental-media-live-start-api.ts)</code>
- **OnError**: throws <code>[Start.StartMultiplex2Error](src/resources/start.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.start.startMultiplex2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartMultiplexResponseAwsElementalMediaLiveStartApi, Start.StartMultiplex2Error&gt;</code>, with `result.value` of type <code>[StartMultiplexResponseAwsElementalMediaLiveStartApi](src/models/start-multiplex-response-aws-elemental-media-live-start-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Stop

> Source: [Stop](src/resources/stop.ts)

<details>
<summary><code>stopChannel2(request: Stop.StopChannel2Request, options?: RequestOptions): ApiPromise&lt;StopChannelResponseAwsElementalMediaLiveStopApi, Stop.StopChannel2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a running channel

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stop.stopChannel2({ channelId: "some example string" });
  // TODO: Handle 'response' of type StopChannelResponseAwsElementalMediaLiveStopApi
} catch (err) {
  // TODO: Handle 'err' of type Stop.StopChannel2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stop.stopChannel2({ channelId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopChannelResponseAwsElementalMediaLiveStopApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelId</code> | <code>string</code> | A request to stop a running channel |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stop.stopChannel2(request)`

- **OnSuccess**: <code>[StopChannelResponseAwsElementalMediaLiveStopApi](src/models/stop-channel-response-aws-elemental-media-live-stop-api.ts)</code>
- **OnError**: throws <code>[Stop.StopChannel2Error](src/resources/stop.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stop.stopChannel2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopChannelResponseAwsElementalMediaLiveStopApi, Stop.StopChannel2Error&gt;</code>, with `result.value` of type <code>[StopChannelResponseAwsElementalMediaLiveStopApi](src/models/stop-channel-response-aws-elemental-media-live-stop-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopInputDevice(request: Stop.StopInputDeviceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Stop.StopInputDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stop an input device that is attached to a MediaConnect flow. (There is no need to stop a device that is attached to a MediaLive input; MediaLive automatically stops the device when the channel stops.)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stop.stopInputDevice({ inputDeviceId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Stop.StopInputDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stop.stopInputDevice({ inputDeviceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputDeviceId</code> | <code>string</code> | The unique ID of the input device to stop. For example, hd-123456789abcdef. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stop.stopInputDevice(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Stop.StopInputDeviceError](src/resources/stop.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stop.stopInputDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Stop.StopInputDeviceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopMultiplex2(request: Stop.StopMultiplex2Request, options?: RequestOptions): ApiPromise&lt;StopMultiplexResponseAwsElementalMediaLiveStopApi, Stop.StopMultiplex2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a running multiplex. If the multiplex isn't running, this action has no effect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stop.stopMultiplex2({ multiplexId: "some example string" });
  // TODO: Handle 'response' of type StopMultiplexResponseAwsElementalMediaLiveStopApi
} catch (err) {
  // TODO: Handle 'err' of type Stop.StopMultiplex2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stop.stopMultiplex2({ multiplexId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopMultiplexResponseAwsElementalMediaLiveStopApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>multiplexId</code> | <code>string</code> | The ID of the multiplex. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stop.stopMultiplex2(request)`

- **OnSuccess**: <code>[StopMultiplexResponseAwsElementalMediaLiveStopApi](src/models/stop-multiplex-response-aws-elemental-media-live-stop-api.ts)</code>
- **OnError**: throws <code>[Stop.StopMultiplex2Error](src/resources/stop.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stop.stopMultiplex2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopMultiplexResponseAwsElementalMediaLiveStopApi, Stop.StopMultiplex2Error&gt;</code>, with `result.value` of type <code>[StopMultiplexResponseAwsElementalMediaLiveStopApi](src/models/stop-multiplex-response-aws-elemental-media-live-stop-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMedialiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

