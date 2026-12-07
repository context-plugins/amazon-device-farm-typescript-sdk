# Reference

> Source: [AwsDeviceFarmAwsDeviceFarmApiClient](src/client.ts)

<details>
<summary><code>createDevicePool(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a device pool.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.createDevicePool({ xAmzTarget: XAmzTarget.DeviceFarm20150623CreateDevicePool });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .createDevicePool({ xAmzTarget: XAmzTarget.DeviceFarm20150623CreateDevicePool })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createDevicePool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createDevicePool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInstanceProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a profile that can be applied to one or more private fleet device instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.createInstanceProfile({
    xAmzTarget: XAmzTargetCreateInstanceProfile.DeviceFarm20150623CreateInstanceProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .createInstanceProfile({
    xAmzTarget: XAmzTargetCreateInstanceProfile.DeviceFarm20150623CreateInstanceProfile,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateInstanceProfile](src/models/xamz-target-create-instance-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createNetworkProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a network profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.createNetworkProfile({
    xAmzTarget: XAmzTargetCreateNetworkProfile.DeviceFarm20150623CreateNetworkProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .createNetworkProfile({ xAmzTarget: XAmzTargetCreateNetworkProfile.DeviceFarm20150623CreateNetworkProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateNetworkProfile](src/models/xamz-target-create-network-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createNetworkProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createNetworkProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.createProject({ xAmzTarget: XAmzTargetCreateProject.DeviceFarm20150623CreateProject });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .createProject({ xAmzTarget: XAmzTargetCreateProject.DeviceFarm20150623CreateProject })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateProject](src/models/xamz-target-create-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRemoteAccessSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Specifies and starts a remote access session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.createRemoteAccessSession({
    xAmzTarget: XAmzTargetCreateRemoteAccessSession.DeviceFarm20150623CreateRemoteAccessSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .createRemoteAccessSession({
    xAmzTarget: XAmzTargetCreateRemoteAccessSession.DeviceFarm20150623CreateRemoteAccessSession,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateRemoteAccessSession](src/models/xamz-target-create-remote-access-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createRemoteAccessSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createRemoteAccessSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTestGridProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Selenium testing project. Projects are used to track TestGridSession instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.createTestGridProject({
    xAmzTarget: XAmzTargetCreateTestGridProject.DeviceFarm20150623CreateTestGridProject,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .createTestGridProject({
    xAmzTarget: XAmzTargetCreateTestGridProject.DeviceFarm20150623CreateTestGridProject,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateTestGridProject](src/models/xamz-target-create-test-grid-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createTestGridProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createTestGridProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTestGridUrl(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a signed, short-term URL that can be passed to a Selenium RemoteWebDriver constructor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.createTestGridUrl({
    xAmzTarget: XAmzTargetCreateTestGridUrl.DeviceFarm20150623CreateTestGridUrl,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .createTestGridUrl({ xAmzTarget: XAmzTargetCreateTestGridUrl.DeviceFarm20150623CreateTestGridUrl })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateTestGridUrl](src/models/xamz-target-create-test-grid-url.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createTestGridUrl(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createTestGridUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createUpload(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Uploads an app or test scripts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.createUpload({ xAmzTarget: XAmzTargetCreateUpload.DeviceFarm20150623CreateUpload });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .createUpload({ xAmzTarget: XAmzTargetCreateUpload.DeviceFarm20150623CreateUpload })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateUpload](src/models/xamz-target-create-upload.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createUpload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createVpceConfiguration(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a configuration record in Device Farm for your Amazon Virtual Private Cloud (VPC) endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.createVpceConfiguration({
    xAmzTarget: XAmzTargetCreateVpceConfiguration.DeviceFarm20150623CreateVpceConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .createVpceConfiguration({
    xAmzTarget: XAmzTargetCreateVpceConfiguration.DeviceFarm20150623CreateVpceConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateVpceConfiguration](src/models/xamz-target-create-vpce-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createVpceConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createVpceConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDevicePool(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a device pool given the pool ARN. Does not allow deletion of curated pools owned by the system.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deleteDevicePool({
    xAmzTarget: XAmzTargetDeleteDevicePool.DeviceFarm20150623DeleteDevicePool,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .deleteDevicePool({ xAmzTarget: XAmzTargetDeleteDevicePool.DeviceFarm20150623DeleteDevicePool })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDevicePool](src/models/xamz-target-delete-device-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteDevicePool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteDevicePool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInstanceProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a profile that can be applied to one or more private device instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deleteInstanceProfile({
    xAmzTarget: XAmzTargetDeleteInstanceProfile.DeviceFarm20150623DeleteInstanceProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .deleteInstanceProfile({
    xAmzTarget: XAmzTargetDeleteInstanceProfile.DeviceFarm20150623DeleteInstanceProfile,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteInstanceProfile](src/models/xamz-target-delete-instance-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteNetworkProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a network profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deleteNetworkProfile({
    xAmzTarget: XAmzTargetDeleteNetworkProfile.DeviceFarm20150623DeleteNetworkProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .deleteNetworkProfile({ xAmzTarget: XAmzTargetDeleteNetworkProfile.DeviceFarm20150623DeleteNetworkProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteNetworkProfile](src/models/xamz-target-delete-network-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteNetworkProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteNetworkProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an AWS Device Farm project, given the project ARN. You cannot delete a project if it has an active run or session. You cannot undo this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deleteProject({ xAmzTarget: XAmzTargetDeleteProject.DeviceFarm20150623DeleteProject });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .deleteProject({ xAmzTarget: XAmzTargetDeleteProject.DeviceFarm20150623DeleteProject })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteProject](src/models/xamz-target-delete-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRemoteAccessSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a completed remote access session and its results. You cannot delete a remote access session if it is still active. You cannot undo this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deleteRemoteAccessSession({
    xAmzTarget: XAmzTargetDeleteRemoteAccessSession.DeviceFarm20150623DeleteRemoteAccessSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .deleteRemoteAccessSession({
    xAmzTarget: XAmzTargetDeleteRemoteAccessSession.DeviceFarm20150623DeleteRemoteAccessSession,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRemoteAccessSession](src/models/xamz-target-delete-remote-access-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteRemoteAccessSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteRemoteAccessSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRun(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the run, given the run ARN. You cannot delete a run if it is still active. You cannot undo this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deleteRun({ xAmzTarget: XAmzTargetDeleteRun.DeviceFarm20150623DeleteRun });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .deleteRun({ xAmzTarget: XAmzTargetDeleteRun.DeviceFarm20150623DeleteRun })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRun](src/models/xamz-target-delete-run.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteRun(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTestGridProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Selenium testing project and all content generated under it. You cannot delete a project if it has active sessions. You cannot undo this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deleteTestGridProject({
    xAmzTarget: XAmzTargetDeleteTestGridProject.DeviceFarm20150623DeleteTestGridProject,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .deleteTestGridProject({
    xAmzTarget: XAmzTargetDeleteTestGridProject.DeviceFarm20150623DeleteTestGridProject,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTestGridProject](src/models/xamz-target-delete-test-grid-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteTestGridProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteTestGridProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUpload(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an upload given the upload ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deleteUpload({ xAmzTarget: XAmzTargetDeleteUpload.DeviceFarm20150623DeleteUpload });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .deleteUpload({ xAmzTarget: XAmzTargetDeleteUpload.DeviceFarm20150623DeleteUpload })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteUpload](src/models/xamz-target-delete-upload.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteUpload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVpceConfiguration(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a configuration for your Amazon Virtual Private Cloud (VPC) endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deleteVpceConfiguration({
    xAmzTarget: XAmzTargetDeleteVpceConfiguration.DeviceFarm20150623DeleteVpceConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .deleteVpceConfiguration({
    xAmzTarget: XAmzTargetDeleteVpceConfiguration.DeviceFarm20150623DeleteVpceConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteVpceConfiguration](src/models/xamz-target-delete-vpce-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteVpceConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteVpceConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountSettings(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the number of unmetered iOS or unmetered Android devices that have been purchased by the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getAccountSettings({
    xAmzTarget: XAmzTargetGetAccountSettings.DeviceFarm20150623GetAccountSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getAccountSettings({ xAmzTarget: XAmzTargetGetAccountSettings.DeviceFarm20150623GetAccountSettings })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAccountSettings](src/models/xamz-target-get-account-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getAccountSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getAccountSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDevice(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a unique device type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getDevice({ xAmzTarget: XAmzTargetGetDevice.DeviceFarm20150623GetDevice });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getDevice({ xAmzTarget: XAmzTargetGetDevice.DeviceFarm20150623GetDevice })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDevice](src/models/xamz-target-get-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeviceInstance(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a device instance that belongs to a private device fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getDeviceInstance({
    xAmzTarget: XAmzTargetGetDeviceInstance.DeviceFarm20150623GetDeviceInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getDeviceInstance({ xAmzTarget: XAmzTargetGetDeviceInstance.DeviceFarm20150623GetDeviceInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDeviceInstance](src/models/xamz-target-get-device-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getDeviceInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getDeviceInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDevicePool(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a device pool.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getDevicePool({ xAmzTarget: XAmzTargetGetDevicePool.DeviceFarm20150623GetDevicePool });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getDevicePool({ xAmzTarget: XAmzTargetGetDevicePool.DeviceFarm20150623GetDevicePool })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDevicePool](src/models/xamz-target-get-device-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getDevicePool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getDevicePool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDevicePoolCompatibility(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about compatibility with a device pool.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getDevicePoolCompatibility({
    xAmzTarget: XAmzTargetGetDevicePoolCompatibility.DeviceFarm20150623GetDevicePoolCompatibility,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getDevicePoolCompatibility({
    xAmzTarget: XAmzTargetGetDevicePoolCompatibility.DeviceFarm20150623GetDevicePoolCompatibility,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDevicePoolCompatibility](src/models/xamz-target-get-device-pool-compatibility.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getDevicePoolCompatibility(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getDevicePoolCompatibility(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstanceProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the specified instance profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getInstanceProfile({
    xAmzTarget: XAmzTargetGetInstanceProfile.DeviceFarm20150623GetInstanceProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getInstanceProfile({ xAmzTarget: XAmzTargetGetInstanceProfile.DeviceFarm20150623GetInstanceProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstanceProfile](src/models/xamz-target-get-instance-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJob(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getJob({ xAmzTarget: XAmzTargetGetJob.DeviceFarm20150623GetJob });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getJob({ xAmzTarget: XAmzTargetGetJob.DeviceFarm20150623GetJob }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetJob](src/models/xamz-target-get-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetJobError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNetworkProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a network profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getNetworkProfile({
    xAmzTarget: XAmzTargetGetNetworkProfile.DeviceFarm20150623GetNetworkProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getNetworkProfile({ xAmzTarget: XAmzTargetGetNetworkProfile.DeviceFarm20150623GetNetworkProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetNetworkProfile](src/models/xamz-target-get-network-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getNetworkProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getNetworkProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOfferingStatus(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the current status and future status of all offerings purchased by an AWS account. The response indicates how many offerings are currently available and the offerings that will be available in the next period. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getOfferingStatus({
    xAmzTarget: XAmzTargetGetOfferingStatus.DeviceFarm20150623GetOfferingStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getOfferingStatus({ xAmzTarget: XAmzTargetGetOfferingStatus.DeviceFarm20150623GetOfferingStatus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOfferingStatus](src/models/xamz-target-get-offering-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getOfferingStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getOfferingStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getProject({ xAmzTarget: XAmzTargetGetProject.DeviceFarm20150623GetProject });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getProject({ xAmzTarget: XAmzTargetGetProject.DeviceFarm20150623GetProject })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetProject](src/models/xamz-target-get-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRemoteAccessSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a link to a currently running remote access session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getRemoteAccessSession({
    xAmzTarget: XAmzTargetGetRemoteAccessSession.DeviceFarm20150623GetRemoteAccessSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getRemoteAccessSession({
    xAmzTarget: XAmzTargetGetRemoteAccessSession.DeviceFarm20150623GetRemoteAccessSession,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRemoteAccessSession](src/models/xamz-target-get-remote-access-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getRemoteAccessSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getRemoteAccessSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRun(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetRunRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getRun({ xAmzTarget: XAmzTargetGetRun.DeviceFarm20150623GetRun });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getRun({ xAmzTarget: XAmzTargetGetRun.DeviceFarm20150623GetRun }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRun](src/models/xamz-target-get-run.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getRun(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetRunError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetRunError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSuite(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a suite.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getSuite({ xAmzTarget: XAmzTargetGetSuite.DeviceFarm20150623GetSuite });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getSuite({ xAmzTarget: XAmzTargetGetSuite.DeviceFarm20150623GetSuite })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSuite](src/models/xamz-target-get-suite.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getSuite(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getSuite(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTest(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a test.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getTest({ xAmzTarget: XAmzTargetGetTest.DeviceFarm20150623GetTest });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetTestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getTest({ xAmzTarget: XAmzTargetGetTest.DeviceFarm20150623GetTest })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTest](src/models/xamz-target-get-test.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getTest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetTestError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getTest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTestGridProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a Selenium testing project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getTestGridProject({
    xAmzTarget: XAmzTargetGetTestGridProject.DeviceFarm20150623GetTestGridProject,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getTestGridProject({ xAmzTarget: XAmzTargetGetTestGridProject.DeviceFarm20150623GetTestGridProject })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTestGridProject](src/models/xamz-target-get-test-grid-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getTestGridProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getTestGridProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTestGridSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A session is an instance of a browser created through a RemoteWebDriver with the URL from CreateTestGridUrlResult. You can use the following to look up sessions: The session ARN. The project ARN and a session ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getTestGridSession({
    xAmzTarget: XAmzTargetGetTestGridSession.DeviceFarm20150623GetTestGridSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getTestGridSession({ xAmzTarget: XAmzTargetGetTestGridSession.DeviceFarm20150623GetTestGridSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTestGridSession](src/models/xamz-target-get-test-grid-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getTestGridSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getTestGridSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUpload(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about an upload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getUpload({ xAmzTarget: XAmzTargetGetUpload.DeviceFarm20150623GetUpload });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getUpload({ xAmzTarget: XAmzTargetGetUpload.DeviceFarm20150623GetUpload })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetUpload](src/models/xamz-target-get-upload.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getUpload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVpceConfiguration(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the configuration settings for your Amazon Virtual Private Cloud (VPC) endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.getVpceConfiguration({
    xAmzTarget: XAmzTargetGetVpceConfiguration.DeviceFarm20150623GetVpceConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .getVpceConfiguration({ xAmzTarget: XAmzTargetGetVpceConfiguration.DeviceFarm20150623GetVpceConfiguration })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetVpceConfiguration](src/models/xamz-target-get-vpce-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getVpceConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getVpceConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>installToRemoteAccessSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Installs an application to the device in a remote access session. For Android applications, the file must be in .apk format. For iOS applications, the file must be in .ipa format.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.installToRemoteAccessSession({
    xAmzTarget: XAmzTargetInstallToRemoteAccessSession.DeviceFarm20150623InstallToRemoteAccessSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .installToRemoteAccessSession({
    xAmzTarget: XAmzTargetInstallToRemoteAccessSession.DeviceFarm20150623InstallToRemoteAccessSession,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetInstallToRemoteAccessSession](src/models/xamz-target-install-to-remote-access-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.installToRemoteAccessSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.installToRemoteAccessSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listArtifacts(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about artifacts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listArtifacts({ xAmzTarget: XAmzTargetListArtifacts.DeviceFarm20150623ListArtifacts });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listArtifacts({ xAmzTarget: XAmzTargetListArtifacts.DeviceFarm20150623ListArtifacts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListArtifacts](src/models/xamz-target-list-artifacts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listArtifacts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listArtifacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDeviceInstances(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the private device instances associated with one or more AWS accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listDeviceInstances({
    xAmzTarget: XAmzTargetListDeviceInstances.DeviceFarm20150623ListDeviceInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listDeviceInstances({ xAmzTarget: XAmzTargetListDeviceInstances.DeviceFarm20150623ListDeviceInstances })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListDeviceInstances](src/models/xamz-target-list-device-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listDeviceInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listDeviceInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDevicePools(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about device pools.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listDevicePools({ xAmzTarget: XAmzTargetListDevicePools.DeviceFarm20150623ListDevicePools });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listDevicePools({ xAmzTarget: XAmzTargetListDevicePools.DeviceFarm20150623ListDevicePools })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListDevicePools](src/models/xamz-target-list-device-pools.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listDevicePools(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listDevicePools(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDevices(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about unique device types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listDevices({ xAmzTarget: XAmzTargetListDevices.DeviceFarm20150623ListDevices });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listDevices({ xAmzTarget: XAmzTargetListDevices.DeviceFarm20150623ListDevices })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListDevices](src/models/xamz-target-list-devices.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listDevices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listDevices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstanceProfiles(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all the instance profiles in an AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listInstanceProfiles({
    xAmzTarget: XAmzTargetListInstanceProfiles.DeviceFarm20150623ListInstanceProfiles,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listInstanceProfiles({ xAmzTarget: XAmzTargetListInstanceProfiles.DeviceFarm20150623ListInstanceProfiles })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListInstanceProfiles](src/models/xamz-target-list-instance-profiles.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listInstanceProfiles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listInstanceProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobs(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about jobs for a given test run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listJobs({ xAmzTarget: XAmzTargetListJobs.DeviceFarm20150623ListJobs });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listJobs({ xAmzTarget: XAmzTargetListJobs.DeviceFarm20150623ListJobs })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListJobs](src/models/xamz-target-list-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listJobs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNetworkProfiles(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of available network profiles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listNetworkProfiles({
    xAmzTarget: XAmzTargetListNetworkProfiles.DeviceFarm20150623ListNetworkProfiles,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listNetworkProfiles({ xAmzTarget: XAmzTargetListNetworkProfiles.DeviceFarm20150623ListNetworkProfiles })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListNetworkProfiles](src/models/xamz-target-list-network-profiles.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listNetworkProfiles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listNetworkProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOfferingPromotions(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of offering promotions. Each offering promotion record contains the ID and description of the promotion. The API returns a NotEligible error if the caller is not permitted to invoke the operation. Contact aws-devicefarm-support@amazon.com if you must be able to invoke this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listOfferingPromotions({
    xAmzTarget: XAmzTargetListOfferingPromotions.DeviceFarm20150623ListOfferingPromotions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listOfferingPromotions({
    xAmzTarget: XAmzTargetListOfferingPromotions.DeviceFarm20150623ListOfferingPromotions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListOfferingPromotions](src/models/xamz-target-list-offering-promotions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listOfferingPromotions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listOfferingPromotions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOfferingTransactions(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all historical purchases, renewals, and system renewal transactions for an AWS account. The list is paginated and ordered by a descending timestamp (most recent transactions are first). The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listOfferingTransactions({
    xAmzTarget: XAmzTargetListOfferingTransactions.DeviceFarm20150623ListOfferingTransactions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listOfferingTransactions({
    xAmzTarget: XAmzTargetListOfferingTransactions.DeviceFarm20150623ListOfferingTransactions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListOfferingTransactions](src/models/xamz-target-list-offering-transactions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listOfferingTransactions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listOfferingTransactions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOfferings(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of products or offerings that the user can manage through the API. Each offering record indicates the recurring price per unit and the frequency for that offering. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listOfferings({ xAmzTarget: XAmzTargetListOfferings.DeviceFarm20150623ListOfferings });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listOfferings({ xAmzTarget: XAmzTargetListOfferings.DeviceFarm20150623ListOfferings })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListOfferings](src/models/xamz-target-list-offerings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listOfferings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listOfferings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProjects(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about projects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listProjects({ xAmzTarget: XAmzTargetListProjects.DeviceFarm20150623ListProjects });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listProjects({ xAmzTarget: XAmzTargetListProjects.DeviceFarm20150623ListProjects })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListProjects](src/models/xamz-target-list-projects.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listProjects(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listProjects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRemoteAccessSessions(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all currently running remote access sessions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listRemoteAccessSessions({
    xAmzTarget: XAmzTargetListRemoteAccessSessions.DeviceFarm20150623ListRemoteAccessSessions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listRemoteAccessSessions({
    xAmzTarget: XAmzTargetListRemoteAccessSessions.DeviceFarm20150623ListRemoteAccessSessions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListRemoteAccessSessions](src/models/xamz-target-list-remote-access-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listRemoteAccessSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listRemoteAccessSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRuns(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about runs, given an AWS Device Farm project ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listRuns({ xAmzTarget: XAmzTargetListRuns.DeviceFarm20150623ListRuns });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listRuns({ xAmzTarget: XAmzTargetListRuns.DeviceFarm20150623ListRuns })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListRuns](src/models/xamz-target-list-runs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listRuns(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSamples(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about samples, given an AWS Device Farm job ARN. Device Farm does not support performance data samples during test executions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listSamples({ xAmzTarget: XAmzTargetListSamples.DeviceFarm20150623ListSamples });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listSamples({ xAmzTarget: XAmzTargetListSamples.DeviceFarm20150623ListSamples })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListSamples](src/models/xamz-target-list-samples.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listSamples(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listSamples(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSuites(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about test suites for a given job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listSuites({ xAmzTarget: XAmzTargetListSuites.DeviceFarm20150623ListSuites });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listSuites({ xAmzTarget: XAmzTargetListSuites.DeviceFarm20150623ListSuites })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListSuites](src/models/xamz-target-list-suites.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listSuites(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listSuites(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the tags for an AWS Device Farm resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.DeviceFarm20150623ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.DeviceFarm20150623ListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTestGridProjects(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of all Selenium testing projects in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listTestGridProjects({
    xAmzTarget: XAmzTargetListTestGridProjects.DeviceFarm20150623ListTestGridProjects,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listTestGridProjects({ xAmzTarget: XAmzTargetListTestGridProjects.DeviceFarm20150623ListTestGridProjects })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListTestGridProjects](src/models/xamz-target-list-test-grid-projects.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listTestGridProjects(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listTestGridProjects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTestGridSessionActions(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the actions taken in a TestGridSession.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listTestGridSessionActions({
    xAmzTarget: XAmzTargetListTestGridSessionActions.DeviceFarm20150623ListTestGridSessionActions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listTestGridSessionActions({
    xAmzTarget: XAmzTargetListTestGridSessionActions.DeviceFarm20150623ListTestGridSessionActions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListTestGridSessionActions](src/models/xamz-target-list-test-grid-session-actions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listTestGridSessionActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listTestGridSessionActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTestGridSessionArtifacts(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of artifacts created during the session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listTestGridSessionArtifacts({
    xAmzTarget: XAmzTargetListTestGridSessionArtifacts.DeviceFarm20150623ListTestGridSessionArtifacts,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listTestGridSessionArtifacts({
    xAmzTarget: XAmzTargetListTestGridSessionArtifacts.DeviceFarm20150623ListTestGridSessionArtifacts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListTestGridSessionArtifacts](src/models/xamz-target-list-test-grid-session-artifacts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listTestGridSessionArtifacts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listTestGridSessionArtifacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTestGridSessions(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of sessions for a TestGridProject.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listTestGridSessions({
    xAmzTarget: XAmzTargetListTestGridSessions.DeviceFarm20150623ListTestGridSessions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listTestGridSessions({ xAmzTarget: XAmzTargetListTestGridSessions.DeviceFarm20150623ListTestGridSessions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListTestGridSessions](src/models/xamz-target-list-test-grid-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listTestGridSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listTestGridSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTests(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about tests in a given test suite.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listTests({ xAmzTarget: XAmzTargetListTests.DeviceFarm20150623ListTests });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listTests({ xAmzTarget: XAmzTargetListTests.DeviceFarm20150623ListTests })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListTests](src/models/xamz-target-list-tests.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listTests(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listTests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUniqueProblems(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about unique problems, such as exceptions or crashes. Unique problems are defined as a single instance of an error across a run, job, or suite. For example, if a call in your application consistently raises an exception (OutOfBoundsException in MyActivity.java:386), ListUniqueProblems returns a single entry instead of many individual entries for that exception.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listUniqueProblems({
    xAmzTarget: XAmzTargetListUniqueProblems.DeviceFarm20150623ListUniqueProblems,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listUniqueProblems({ xAmzTarget: XAmzTargetListUniqueProblems.DeviceFarm20150623ListUniqueProblems })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListUniqueProblems](src/models/xamz-target-list-unique-problems.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listUniqueProblems(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listUniqueProblems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUploads(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about uploads, given an AWS Device Farm project ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listUploads({ xAmzTarget: XAmzTargetListUploads.DeviceFarm20150623ListUploads });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listUploads({ xAmzTarget: XAmzTargetListUploads.DeviceFarm20150623ListUploads })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListUploads](src/models/xamz-target-list-uploads.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listUploads(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listUploads(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVpceConfigurations(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all Amazon Virtual Private Cloud (VPC) endpoint configurations in the AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listVpceConfigurations({
    xAmzTarget: XAmzTargetListVpceConfigurations.DeviceFarm20150623ListVpceConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .listVpceConfigurations({
    xAmzTarget: XAmzTargetListVpceConfigurations.DeviceFarm20150623ListVpceConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListVpceConfigurations](src/models/xamz-target-list-vpce-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listVpceConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listVpceConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>purchaseOffering(request: AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Immediately purchases offerings for an AWS account. Offerings renew with the latest total purchased quantity for an offering, unless the renewal was overridden. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.purchaseOffering({
    xAmzTarget: XAmzTargetPurchaseOffering.DeviceFarm20150623PurchaseOffering,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .purchaseOffering({ xAmzTarget: XAmzTargetPurchaseOffering.DeviceFarm20150623PurchaseOffering })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetPurchaseOffering](src/models/xamz-target-purchase-offering.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.purchaseOffering(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.purchaseOffering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>renewOffering(request: AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Explicitly sets the quantity of devices to renew for an offering, starting from the effectiveDate of the next period. The API returns a NotEligible error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact aws-devicefarm-support@amazon.com.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.renewOffering({ xAmzTarget: XAmzTargetRenewOffering.DeviceFarm20150623RenewOffering });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .renewOffering({ xAmzTarget: XAmzTargetRenewOffering.DeviceFarm20150623RenewOffering })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetRenewOffering](src/models/xamz-target-renew-offering.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.renewOffering(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.renewOffering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>scheduleRun(request: AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Schedules a run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduleRun({ xAmzTarget: XAmzTargetScheduleRun.DeviceFarm20150623ScheduleRun });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .scheduleRun({ xAmzTarget: XAmzTargetScheduleRun.DeviceFarm20150623ScheduleRun })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetScheduleRun](src/models/xamz-target-schedule-run.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduleRun(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduleRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopJob(request: AwsDeviceFarmAwsDeviceFarmApiClient.StopJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a stop request for the current job. AWS Device Farm immediately stops the job on the device where tests have not started. You are not billed for this device. On the device where tests have started, setup suite and teardown suite tests run to completion on the device. You are billed for setup, teardown, and any tests that were in progress or already completed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stopJob({ xAmzTarget: XAmzTargetStopJob.DeviceFarm20150623StopJob });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.StopJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .stopJob({ xAmzTarget: XAmzTargetStopJob.DeviceFarm20150623StopJob })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetStopJob](src/models/xamz-target-stop-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stopJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.StopJobError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stopJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopRemoteAccessSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Ends a specified remote access session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stopRemoteAccessSession({
    xAmzTarget: XAmzTargetStopRemoteAccessSession.DeviceFarm20150623StopRemoteAccessSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .stopRemoteAccessSession({
    xAmzTarget: XAmzTargetStopRemoteAccessSession.DeviceFarm20150623StopRemoteAccessSession,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetStopRemoteAccessSession](src/models/xamz-target-stop-remote-access-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stopRemoteAccessSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stopRemoteAccessSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopRun(request: AwsDeviceFarmAwsDeviceFarmApiClient.StopRunRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a stop request for the current test run. AWS Device Farm immediately stops the run on devices where tests have not started. You are not billed for these devices. On devices where tests have started executing, setup suite and teardown suite tests run to completion on those devices. You are billed for setup, teardown, and any tests that were in progress or already completed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stopRun({ xAmzTarget: XAmzTargetStopRun.DeviceFarm20150623StopRun });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.StopRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .stopRun({ xAmzTarget: XAmzTargetStopRun.DeviceFarm20150623StopRun })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetStopRun](src/models/xamz-target-stop-run.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stopRun(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.StopRunError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stopRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopRunError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagResource({ xAmzTarget: XAmzTargetTagResource.DeviceFarm20150623TagResource });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .tagResource({ xAmzTarget: XAmzTargetTagResource.DeviceFarm20150623TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.untagResource({ xAmzTarget: XAmzTargetUntagResource.DeviceFarm20150623UntagResource });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.DeviceFarm20150623UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDeviceInstance(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates information about a private device instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.updateDeviceInstance({
    xAmzTarget: XAmzTargetUpdateDeviceInstance.DeviceFarm20150623UpdateDeviceInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .updateDeviceInstance({ xAmzTarget: XAmzTargetUpdateDeviceInstance.DeviceFarm20150623UpdateDeviceInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDeviceInstance](src/models/xamz-target-update-device-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateDeviceInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateDeviceInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDevicePool(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the name, description, and rules in a device pool given the attributes and the pool ARN. Rule updates are all-or-nothing, meaning they can only be updated as a whole (or not at all).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.updateDevicePool({
    xAmzTarget: XAmzTargetUpdateDevicePool.DeviceFarm20150623UpdateDevicePool,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .updateDevicePool({ xAmzTarget: XAmzTargetUpdateDevicePool.DeviceFarm20150623UpdateDevicePool })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDevicePool](src/models/xamz-target-update-device-pool.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateDevicePool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateDevicePool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInstanceProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates information about an existing private device instance profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.updateInstanceProfile({
    xAmzTarget: XAmzTargetUpdateInstanceProfile.DeviceFarm20150623UpdateInstanceProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .updateInstanceProfile({
    xAmzTarget: XAmzTargetUpdateInstanceProfile.DeviceFarm20150623UpdateInstanceProfile,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateInstanceProfile](src/models/xamz-target-update-instance-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNetworkProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the network profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.updateNetworkProfile({
    xAmzTarget: XAmzTargetUpdateNetworkProfile.DeviceFarm20150623UpdateNetworkProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .updateNetworkProfile({ xAmzTarget: XAmzTargetUpdateNetworkProfile.DeviceFarm20150623UpdateNetworkProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateNetworkProfile](src/models/xamz-target-update-network-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateNetworkProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateNetworkProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified project name, given the project ARN and a new name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.updateProject({ xAmzTarget: XAmzTargetUpdateProject.DeviceFarm20150623UpdateProject });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .updateProject({ xAmzTarget: XAmzTargetUpdateProject.DeviceFarm20150623UpdateProject })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProject](src/models/xamz-target-update-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTestGridProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Change details of a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.updateTestGridProject({
    xAmzTarget: XAmzTargetUpdateTestGridProject.DeviceFarm20150623UpdateTestGridProject,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .updateTestGridProject({
    xAmzTarget: XAmzTargetUpdateTestGridProject.DeviceFarm20150623UpdateTestGridProject,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTestGridProject](src/models/xamz-target-update-test-grid-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateTestGridProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateTestGridProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUpload(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an uploaded test spec.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.updateUpload({ xAmzTarget: XAmzTargetUpdateUpload.DeviceFarm20150623UpdateUpload });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .updateUpload({ xAmzTarget: XAmzTargetUpdateUpload.DeviceFarm20150623UpdateUpload })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateUpload](src/models/xamz-target-update-upload.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateUpload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVpceConfiguration(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates information about an Amazon Virtual Private Cloud (VPC) endpoint configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.updateVpceConfiguration({
    xAmzTarget: XAmzTargetUpdateVpceConfiguration.DeviceFarm20150623UpdateVpceConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client
  .updateVpceConfiguration({
    xAmzTarget: XAmzTargetUpdateVpceConfiguration.DeviceFarm20150623UpdateVpceConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateVpceConfiguration](src/models/xamz-target-update-vpce-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateVpceConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateVpceConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsDeviceFarmAwsDeviceFarmApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

