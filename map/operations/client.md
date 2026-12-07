<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsDeviceFarmAwsDeviceFarmApiClient — ungrouped operations

Accessor: `client` (the client itself) · Source: `src/client.ts` · 77 operations · Request and error types: namespace `AwsDeviceFarmAwsDeviceFarmApiClient`

Operations the spec leaves untagged are methods on the client rather than on a resource, so there is no accessor property to go through. The request type still lives in a namespace merged onto the exported class, so you write `AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolRequestParams`.

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-device-farm-aws-device-farm-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDevicePool

- **Signature**: `createDevicePool(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolError>`
- **Wire**: `POST /#CreateDevicePool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### createInstanceProfile

- **Signature**: `createInstanceProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileError>`
- **Wire**: `POST /#CreateInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateInstanceProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateInstanceProfile` | `xAmzTargetCreateInstanceProfileSchema` | `src/models/xamz-target-create-instance-profile.ts` |

### createNetworkProfile

- **Signature**: `createNetworkProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileError>`
- **Wire**: `POST /#CreateNetworkProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateNetworkProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateNetworkProfile` | `xAmzTargetCreateNetworkProfileSchema` | `src/models/xamz-target-create-network-profile.ts` |

### createProject

- **Signature**: `createProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectError>`
- **Wire**: `POST /#CreateProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateProject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateProject` | `xAmzTargetCreateProjectSchema` | `src/models/xamz-target-create-project.ts` |

### createRemoteAccessSession

- **Signature**: `createRemoteAccessSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionError>`
- **Wire**: `POST /#CreateRemoteAccessSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateRemoteAccessSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateRemoteAccessSession` | `xAmzTargetCreateRemoteAccessSessionSchema` | `src/models/xamz-target-create-remote-access-session.ts` |

### createTestGridProject

- **Signature**: `createTestGridProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectError>`
- **Wire**: `POST /#CreateTestGridProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateTestGridProject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateTestGridProject` | `xAmzTargetCreateTestGridProjectSchema` | `src/models/xamz-target-create-test-grid-project.ts` |

### createTestGridUrl

- **Signature**: `createTestGridUrl(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlError>`
- **Wire**: `POST /#CreateTestGridUrl`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateTestGridUrl` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateTestGridUrl` | `xAmzTargetCreateTestGridUrlSchema` | `src/models/xamz-target-create-test-grid-url.ts` |

### createUpload

- **Signature**: `createUpload(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadError>`
- **Wire**: `POST /#CreateUpload`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateUpload` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateUpload` | `xAmzTargetCreateUploadSchema` | `src/models/xamz-target-create-upload.ts` |

### createVpceConfiguration

- **Signature**: `createVpceConfiguration(request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationError>`
- **Wire**: `POST /#CreateVPCEConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateVpceConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateVpceConfiguration` | `xAmzTargetCreateVpceConfigurationSchema` | `src/models/xamz-target-create-vpce-configuration.ts` |

### deleteDevicePool

- **Signature**: `deleteDevicePool(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolError>`
- **Wire**: `POST /#DeleteDevicePool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDevicePool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDevicePool` | `xAmzTargetDeleteDevicePoolSchema` | `src/models/xamz-target-delete-device-pool.ts` |

### deleteInstanceProfile

- **Signature**: `deleteInstanceProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileError>`
- **Wire**: `POST /#DeleteInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteInstanceProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteInstanceProfile` | `xAmzTargetDeleteInstanceProfileSchema` | `src/models/xamz-target-delete-instance-profile.ts` |

### deleteNetworkProfile

- **Signature**: `deleteNetworkProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileError>`
- **Wire**: `POST /#DeleteNetworkProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteNetworkProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteNetworkProfile` | `xAmzTargetDeleteNetworkProfileSchema` | `src/models/xamz-target-delete-network-profile.ts` |

### deleteProject

- **Signature**: `deleteProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectError>`
- **Wire**: `POST /#DeleteProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteProject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteProject` | `xAmzTargetDeleteProjectSchema` | `src/models/xamz-target-delete-project.ts` |

### deleteRemoteAccessSession

- **Signature**: `deleteRemoteAccessSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionError>`
- **Wire**: `POST /#DeleteRemoteAccessSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRemoteAccessSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRemoteAccessSession` | `xAmzTargetDeleteRemoteAccessSessionSchema` | `src/models/xamz-target-delete-remote-access-session.ts` |

### deleteRun

- **Signature**: `deleteRun(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunError>`
- **Wire**: `POST /#DeleteRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRun` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRun` | `xAmzTargetDeleteRunSchema` | `src/models/xamz-target-delete-run.ts` |

### deleteTestGridProject

- **Signature**: `deleteTestGridProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectError>`
- **Wire**: `POST /#DeleteTestGridProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTestGridProject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTestGridProject` | `xAmzTargetDeleteTestGridProjectSchema` | `src/models/xamz-target-delete-test-grid-project.ts` |

### deleteUpload

- **Signature**: `deleteUpload(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadError>`
- **Wire**: `POST /#DeleteUpload`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteUpload` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteUpload` | `xAmzTargetDeleteUploadSchema` | `src/models/xamz-target-delete-upload.ts` |

### deleteVpceConfiguration

- **Signature**: `deleteVpceConfiguration(request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationError>`
- **Wire**: `POST /#DeleteVPCEConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteVpceConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteVpceConfiguration` | `xAmzTargetDeleteVpceConfigurationSchema` | `src/models/xamz-target-delete-vpce-configuration.ts` |

### getAccountSettings

- **Signature**: `getAccountSettings(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsError>`
- **Wire**: `POST /#GetAccountSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAccountSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAccountSettings` | `xAmzTargetGetAccountSettingsSchema` | `src/models/xamz-target-get-account-settings.ts` |

### getDevice

- **Signature**: `getDevice(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceError>`
- **Wire**: `POST /#GetDevice`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDevice` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDevice` | `xAmzTargetGetDeviceSchema` | `src/models/xamz-target-get-device.ts` |

### getDeviceInstance

- **Signature**: `getDeviceInstance(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceError>`
- **Wire**: `POST /#GetDeviceInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDeviceInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDeviceInstance` | `xAmzTargetGetDeviceInstanceSchema` | `src/models/xamz-target-get-device-instance.ts` |

### getDevicePool

- **Signature**: `getDevicePool(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolError>`
- **Wire**: `POST /#GetDevicePool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDevicePool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDevicePool` | `xAmzTargetGetDevicePoolSchema` | `src/models/xamz-target-get-device-pool.ts` |

### getDevicePoolCompatibility

- **Signature**: `getDevicePoolCompatibility(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityError>`
- **Wire**: `POST /#GetDevicePoolCompatibility`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDevicePoolCompatibility` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDevicePoolCompatibility` | `xAmzTargetGetDevicePoolCompatibilitySchema` | `src/models/xamz-target-get-device-pool-compatibility.ts` |

### getInstanceProfile

- **Signature**: `getInstanceProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileError>`
- **Wire**: `POST /#GetInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstanceProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstanceProfile` | `xAmzTargetGetInstanceProfileSchema` | `src/models/xamz-target-get-instance-profile.ts` |

### getJob

- **Signature**: `getJob(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetJobError>`
- **Wire**: `POST /#GetJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetJob` | `xAmzTargetGetJobSchema` | `src/models/xamz-target-get-job.ts` |

### getNetworkProfile

- **Signature**: `getNetworkProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileError>`
- **Wire**: `POST /#GetNetworkProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetNetworkProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetNetworkProfile` | `xAmzTargetGetNetworkProfileSchema` | `src/models/xamz-target-get-network-profile.ts` |

### getOfferingStatus

- **Signature**: `getOfferingStatus(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusError>`
- **Wire**: `POST /#GetOfferingStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOfferingStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOfferingStatus` | `xAmzTargetGetOfferingStatusSchema` | `src/models/xamz-target-get-offering-status.ts` |

### getProject

- **Signature**: `getProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectError>`
- **Wire**: `POST /#GetProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetProject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetProject` | `xAmzTargetGetProjectSchema` | `src/models/xamz-target-get-project.ts` |

### getRemoteAccessSession

- **Signature**: `getRemoteAccessSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionError>`
- **Wire**: `POST /#GetRemoteAccessSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRemoteAccessSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRemoteAccessSession` | `xAmzTargetGetRemoteAccessSessionSchema` | `src/models/xamz-target-get-remote-access-session.ts` |

### getRun

- **Signature**: `getRun(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetRunRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetRunError>`
- **Wire**: `POST /#GetRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetRunRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRun` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRun` | `xAmzTargetGetRunSchema` | `src/models/xamz-target-get-run.ts` |

### getSuite

- **Signature**: `getSuite(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteError>`
- **Wire**: `POST /#GetSuite`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSuite` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSuite` | `xAmzTargetGetSuiteSchema` | `src/models/xamz-target-get-suite.ts` |

### getTest

- **Signature**: `getTest(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestError>`
- **Wire**: `POST /#GetTest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetTestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetTestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTest` | `xAmzTargetGetTestSchema` | `src/models/xamz-target-get-test.ts` |

### getTestGridProject

- **Signature**: `getTestGridProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectError>`
- **Wire**: `POST /#GetTestGridProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTestGridProject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTestGridProject` | `xAmzTargetGetTestGridProjectSchema` | `src/models/xamz-target-get-test-grid-project.ts` |

### getTestGridSession

- **Signature**: `getTestGridSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionError>`
- **Wire**: `POST /#GetTestGridSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTestGridSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTestGridSession` | `xAmzTargetGetTestGridSessionSchema` | `src/models/xamz-target-get-test-grid-session.ts` |

### getUpload

- **Signature**: `getUpload(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadError>`
- **Wire**: `POST /#GetUpload`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetUpload` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetUpload` | `xAmzTargetGetUploadSchema` | `src/models/xamz-target-get-upload.ts` |

### getVpceConfiguration

- **Signature**: `getVpceConfiguration(request: AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationError>`
- **Wire**: `POST /#GetVPCEConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetVpceConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetVpceConfiguration` | `xAmzTargetGetVpceConfigurationSchema` | `src/models/xamz-target-get-vpce-configuration.ts` |

### installToRemoteAccessSession

- **Signature**: `installToRemoteAccessSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionError>`
- **Wire**: `POST /#InstallToRemoteAccessSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetInstallToRemoteAccessSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetInstallToRemoteAccessSession` | `xAmzTargetInstallToRemoteAccessSessionSchema` | `src/models/xamz-target-install-to-remote-access-session.ts` |

### listArtifacts

- **Signature**: `listArtifacts(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsError>`
- **Wire**: `POST /#ListArtifacts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListArtifacts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListArtifacts` | `xAmzTargetListArtifactsSchema` | `src/models/xamz-target-list-artifacts.ts` |

### listDeviceInstances

- **Signature**: `listDeviceInstances(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesError>`
- **Wire**: `POST /#ListDeviceInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDeviceInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDeviceInstances` | `xAmzTargetListDeviceInstancesSchema` | `src/models/xamz-target-list-device-instances.ts` |

### listDevicePools

- **Signature**: `listDevicePools(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsError>`
- **Wire**: `POST /#ListDevicePools`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDevicePools` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDevicePools` | `xAmzTargetListDevicePoolsSchema` | `src/models/xamz-target-list-device-pools.ts` |

### listDevices

- **Signature**: `listDevices(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesError>`
- **Wire**: `POST /#ListDevices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDevices` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDevices` | `xAmzTargetListDevicesSchema` | `src/models/xamz-target-list-devices.ts` |

### listInstanceProfiles

- **Signature**: `listInstanceProfiles(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesError>`
- **Wire**: `POST /#ListInstanceProfiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInstanceProfiles` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInstanceProfiles` | `xAmzTargetListInstanceProfilesSchema` | `src/models/xamz-target-list-instance-profiles.ts` |

### listJobs

- **Signature**: `listJobs(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsError>`
- **Wire**: `POST /#ListJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListJobs` | `xAmzTargetListJobsSchema` | `src/models/xamz-target-list-jobs.ts` |

### listNetworkProfiles

- **Signature**: `listNetworkProfiles(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesError>`
- **Wire**: `POST /#ListNetworkProfiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListNetworkProfiles` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListNetworkProfiles` | `xAmzTargetListNetworkProfilesSchema` | `src/models/xamz-target-list-network-profiles.ts` |

### listOfferingPromotions

- **Signature**: `listOfferingPromotions(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsError>`
- **Wire**: `POST /#ListOfferingPromotions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListOfferingPromotions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListOfferingPromotions` | `xAmzTargetListOfferingPromotionsSchema` | `src/models/xamz-target-list-offering-promotions.ts` |

### listOfferingTransactions

- **Signature**: `listOfferingTransactions(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsError>`
- **Wire**: `POST /#ListOfferingTransactions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListOfferingTransactions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListOfferingTransactions` | `xAmzTargetListOfferingTransactionsSchema` | `src/models/xamz-target-list-offering-transactions.ts` |

### listOfferings

- **Signature**: `listOfferings(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsError>`
- **Wire**: `POST /#ListOfferings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListOfferings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListOfferings` | `xAmzTargetListOfferingsSchema` | `src/models/xamz-target-list-offerings.ts` |

### listProjects

- **Signature**: `listProjects(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsError>`
- **Wire**: `POST /#ListProjects`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListProjects` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListProjects` | `xAmzTargetListProjectsSchema` | `src/models/xamz-target-list-projects.ts` |

### listRemoteAccessSessions

- **Signature**: `listRemoteAccessSessions(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsError>`
- **Wire**: `POST /#ListRemoteAccessSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRemoteAccessSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRemoteAccessSessions` | `xAmzTargetListRemoteAccessSessionsSchema` | `src/models/xamz-target-list-remote-access-sessions.ts` |

### listRuns

- **Signature**: `listRuns(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsError>`
- **Wire**: `POST /#ListRuns`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRuns` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRuns` | `xAmzTargetListRunsSchema` | `src/models/xamz-target-list-runs.ts` |

### listSamples

- **Signature**: `listSamples(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesError>`
- **Wire**: `POST /#ListSamples`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSamples` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSamples` | `xAmzTargetListSamplesSchema` | `src/models/xamz-target-list-samples.ts` |

### listSuites

- **Signature**: `listSuites(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesError>`
- **Wire**: `POST /#ListSuites`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSuites` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSuites` | `xAmzTargetListSuitesSchema` | `src/models/xamz-target-list-suites.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listTestGridProjects

- **Signature**: `listTestGridProjects(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsError>`
- **Wire**: `POST /#ListTestGridProjects`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTestGridProjects` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTestGridProjects` | `xAmzTargetListTestGridProjectsSchema` | `src/models/xamz-target-list-test-grid-projects.ts` |

### listTestGridSessionActions

- **Signature**: `listTestGridSessionActions(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsError>`
- **Wire**: `POST /#ListTestGridSessionActions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTestGridSessionActions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTestGridSessionActions` | `xAmzTargetListTestGridSessionActionsSchema` | `src/models/xamz-target-list-test-grid-session-actions.ts` |

### listTestGridSessionArtifacts

- **Signature**: `listTestGridSessionArtifacts(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsError>`
- **Wire**: `POST /#ListTestGridSessionArtifacts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTestGridSessionArtifacts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTestGridSessionArtifacts` | `xAmzTargetListTestGridSessionArtifactsSchema` | `src/models/xamz-target-list-test-grid-session-artifacts.ts` |

### listTestGridSessions

- **Signature**: `listTestGridSessions(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsError>`
- **Wire**: `POST /#ListTestGridSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTestGridSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTestGridSessions` | `xAmzTargetListTestGridSessionsSchema` | `src/models/xamz-target-list-test-grid-sessions.ts` |

### listTests

- **Signature**: `listTests(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsError>`
- **Wire**: `POST /#ListTests`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTests` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTests` | `xAmzTargetListTestsSchema` | `src/models/xamz-target-list-tests.ts` |

### listUniqueProblems

- **Signature**: `listUniqueProblems(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsError>`
- **Wire**: `POST /#ListUniqueProblems`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUniqueProblems` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUniqueProblems` | `xAmzTargetListUniqueProblemsSchema` | `src/models/xamz-target-list-unique-problems.ts` |

### listUploads

- **Signature**: `listUploads(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsError>`
- **Wire**: `POST /#ListUploads`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUploads` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUploads` | `xAmzTargetListUploadsSchema` | `src/models/xamz-target-list-uploads.ts` |

### listVpceConfigurations

- **Signature**: `listVpceConfigurations(request: AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsError>`
- **Wire**: `POST /#ListVPCEConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListVpceConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListVpceConfigurations` | `xAmzTargetListVpceConfigurationsSchema` | `src/models/xamz-target-list-vpce-configurations.ts` |

### purchaseOffering

- **Signature**: `purchaseOffering(request: AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingError>`
- **Wire**: `POST /#PurchaseOffering`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPurchaseOffering` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPurchaseOffering` | `xAmzTargetPurchaseOfferingSchema` | `src/models/xamz-target-purchase-offering.ts` |

### renewOffering

- **Signature**: `renewOffering(request: AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingError>`
- **Wire**: `POST /#RenewOffering`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRenewOffering` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRenewOffering` | `xAmzTargetRenewOfferingSchema` | `src/models/xamz-target-renew-offering.ts` |

### scheduleRun

- **Signature**: `scheduleRun(request: AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunError>`
- **Wire**: `POST /#ScheduleRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetScheduleRun` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetScheduleRun` | `xAmzTargetScheduleRunSchema` | `src/models/xamz-target-schedule-run.ts` |

### stopJob

- **Signature**: `stopJob(request: AwsDeviceFarmAwsDeviceFarmApiClient.StopJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopJobError>`
- **Wire**: `POST /#StopJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.StopJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.StopJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopJob` | `xAmzTargetStopJobSchema` | `src/models/xamz-target-stop-job.ts` |

### stopRemoteAccessSession

- **Signature**: `stopRemoteAccessSession(request: AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionError>`
- **Wire**: `POST /#StopRemoteAccessSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopRemoteAccessSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopRemoteAccessSession` | `xAmzTargetStopRemoteAccessSessionSchema` | `src/models/xamz-target-stop-remote-access-session.ts` |

### stopRun

- **Signature**: `stopRun(request: AwsDeviceFarmAwsDeviceFarmApiClient.StopRunRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopRunError>`
- **Wire**: `POST /#StopRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.StopRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.StopRunRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopRun` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopRun` | `xAmzTargetStopRunSchema` | `src/models/xamz-target-stop-run.ts` |

### tagResource

- **Signature**: `tagResource(request: AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateDeviceInstance

- **Signature**: `updateDeviceInstance(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceError>`
- **Wire**: `POST /#UpdateDeviceInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDeviceInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDeviceInstance` | `xAmzTargetUpdateDeviceInstanceSchema` | `src/models/xamz-target-update-device-instance.ts` |

### updateDevicePool

- **Signature**: `updateDevicePool(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolError>`
- **Wire**: `POST /#UpdateDevicePool`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDevicePool` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDevicePool` | `xAmzTargetUpdateDevicePoolSchema` | `src/models/xamz-target-update-device-pool.ts` |

### updateInstanceProfile

- **Signature**: `updateInstanceProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileError>`
- **Wire**: `POST /#UpdateInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateInstanceProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateInstanceProfile` | `xAmzTargetUpdateInstanceProfileSchema` | `src/models/xamz-target-update-instance-profile.ts` |

### updateNetworkProfile

- **Signature**: `updateNetworkProfile(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileError>`
- **Wire**: `POST /#UpdateNetworkProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateNetworkProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateNetworkProfile` | `xAmzTargetUpdateNetworkProfileSchema` | `src/models/xamz-target-update-network-profile.ts` |

### updateProject

- **Signature**: `updateProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectError>`
- **Wire**: `POST /#UpdateProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProject` | `xAmzTargetUpdateProjectSchema` | `src/models/xamz-target-update-project.ts` |

### updateTestGridProject

- **Signature**: `updateTestGridProject(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectError>`
- **Wire**: `POST /#UpdateTestGridProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTestGridProject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTestGridProject` | `xAmzTargetUpdateTestGridProjectSchema` | `src/models/xamz-target-update-test-grid-project.ts` |

### updateUpload

- **Signature**: `updateUpload(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadError>`
- **Wire**: `POST /#UpdateUpload`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateUpload` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateUpload` | `xAmzTargetUpdateUploadSchema` | `src/models/xamz-target-update-upload.ts` |

### updateVpceConfiguration

- **Signature**: `updateVpceConfiguration(request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationError>`
- **Wire**: `POST /#UpdateVPCEConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AwsDeviceFarmAwsDeviceFarmApiError` with `kind: "api"`, an instance of `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateVpceConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateVpceConfiguration` | `xAmzTargetUpdateVpceConfigurationSchema` | `src/models/xamz-target-update-vpce-configuration.ts` |

