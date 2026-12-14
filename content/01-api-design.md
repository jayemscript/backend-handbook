# API Design

Design APIs that clients can use and maintain as requirements change.

## REST API
### Description
A REST API exposes resources over HTTP and uses standard methods to operate on them.
### Why it matters
A predictable resource model helps clients understand how to read and change data.
### Usage
Use REST for resource-oriented HTTP APIs. Avoid forcing every workflow into resource endpoints when a purpose-built operation is clearer.
### Example
```http
GET /users/42
```
### Common mistakes
- Treating every request as a state-changing action and ignoring HTTP method semantics.
- Returning inconsistent error formats across endpoints.
### Related terms
- [HTTP Methods](/topics/http-networking/http-methods/)
- [Status Codes](/topics/http-networking/status-codes/)

## GraphQL
### Description
GraphQL is a query language and runtime that lets clients request fields from a typed API schema.
### Why it matters
It can reduce over-fetching and support screens that combine related data.
### Usage
Use GraphQL when multiple clients need flexible queries across a connected data model. It adds schema, resolver, authorization, and query-cost management overhead.
### Example
```graphql
query UserName($id: ID!) {
  user(id: $id) { name }
}
```
### Common mistakes
- Assuming a single endpoint removes the need for authorization checks on individual fields.
- Allowing unbounded expensive queries without depth or cost controls.
### Related terms
- [Request Validation / DTO](/topics/api-design/request-validation-dto/)

## gRPC
### Description
gRPC is a remote procedure call framework that typically uses Protocol Buffers and HTTP/2.
### Why it matters
Generated clients and defined service contracts help services communicate consistently.
### Usage
Use it for service-to-service communication when supported clients and infrastructure make it a good fit. Browser-facing use may need a gRPC-Web compatible setup.
### Example
```proto
service Greeter {
  rpc SayHello (HelloRequest) returns (HelloReply);
}
```
### Common mistakes
- Treating the binary wire format as automatically faster for every workload.
- Forgetting to plan schema changes for deployed clients.
### Related terms
- [API Versioning](/topics/api-design/api-versioning/)

## WebSocket
### Description
WebSocket provides a persistent, bidirectional connection between a client and server.
### Why it matters
Both sides can send messages without opening a new HTTP request for every update.
### Usage
Use it for interactive, low-latency updates such as chat. For occasional server updates, a simpler HTTP polling or event stream may be enough.
### Common mistakes
- Omitting authentication, authorization, message validation, or connection limits.
- Assuming a connection stays alive through every proxy and network change.
### Related terms
- [Server-Sent Events (SSE)](/topics/api-design/server-sent-events-sse/)

## Server-Sent Events (SSE)
### Description
Server-Sent Events stream text events from a server to a client over HTTP.
### Why it matters
A client can receive ongoing server updates over a standard HTTP connection.
### Usage
Use SSE for one-way updates when clients do not need to send messages over the same connection. Use another protocol when interactive bidirectional messaging is required.
### Example
```http
Content-Type: text/event-stream
```
### Common mistakes
- Forgetting reconnect behavior and event identifiers when clients need to resume a stream.
- Using an event stream for large binary messages.
### Related terms
- [WebSocket](/topics/api-design/websocket/)

## Webhook
### Description
A webhook is an HTTP request one system sends another when an event occurs.
### Why it matters
It allows event notifications without repeatedly polling the sending service.
### Usage
Use webhooks for integrations that need event notifications. Verify signatures over the exact raw request body when the provider requires it.
### Common mistakes
- Trusting the payload without authenticating its origin.
- Processing duplicate deliveries as if they were always unique.
### Related terms
- [HMAC](/topics/security-cryptography/hmac/)
- [Idempotency](/topics/async-concurrency/idempotency/)

## Request Validation / DTO
### Description
Request validation checks that incoming data has the expected shape and acceptable values. A DTO describes the data an endpoint accepts.
### Why it matters
Validating at the boundary prevents malformed or unexpected input from reaching application logic.
### Usage
Validate untrusted input on every request. Apply authorization separately because valid input does not prove permission.
### Example
```ts
type CreateUser = { email: string };
function isCreateUser(value: unknown): value is CreateUser {
  return typeof value === "object" && value !== null && "email" in value && typeof value.email === "string";
}
```
### Common mistakes
- Assuming TypeScript types validate data received at runtime.
- Treating validation as a replacement for authorization or output encoding.
### Related terms
- [GraphQL](/topics/api-design/graphql/)

## Pagination
### Description
Pagination returns a large collection in smaller batches.
### Why it matters
It keeps responses manageable and lets clients display results sooner.
### Usage
Use it for lists that can grow. A small, fixed list can usually be returned in one response. Cursor pagination suits changing datasets and stable traversal.
### Example
```http
GET /products?limit=20&cursor=eyJpZCI6MTAwfQ
```
### Common mistakes
- Using unstable ordering without a unique tie-breaker.
- Accepting unbounded page sizes.
### Related terms
- [REST API](/topics/api-design/rest-api/)

## API Versioning
### Description
API versioning lets an API change while giving existing clients time to upgrade.
### Why it matters
Clients do not all deploy at once, so breaking changes need a compatibility strategy.
### Usage
Version an API when a change cannot remain backward compatible. Prefer additive changes when they meet the need.
### Example
```http
GET /v1/users
```
### Common mistakes
- Creating a new version for every small additive field.
- Keeping old versions without a documented deprecation policy.
### Related terms
- [gRPC](/topics/api-design/grpc/)

## OpenAPI / Swagger
### Description
OpenAPI is a language-neutral description format for HTTP APIs. Swagger is a set of tools that work with OpenAPI descriptions.
### Why it matters
A machine-readable contract supports documentation, validation, and client generation.
### Usage
Use an OpenAPI document to describe supported endpoints and schemas. Keep it aligned with the behavior the server actually accepts.
### Example
```yaml
openapi: 3.1.0
info:
  title: Users API
  version: 1.0.0
```
### Common mistakes
- Treating generated documentation as proof that the implementation matches the contract.
- Publishing internal or sensitive endpoints unintentionally.
### Related terms
- [Request Validation / DTO](/topics/api-design/request-validation-dto/)

## Postman / Bruno
### Description
Postman and Bruno are tools for composing, running, and organizing API requests.
### Why it matters
Shared request collections make it easier to explore and reproduce API behavior.
### Usage
Use request collections for development and manual checks. Keep secrets out of committed collections and use automated tests for repeatable checks.
### Common mistakes
- Committing live credentials in collection variables.
- Relying on manual requests as the only regression coverage.
### Related terms
- [OpenAPI / Swagger](/topics/api-design/openapi-swagger/)