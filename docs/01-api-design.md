# API Design

## REST API
- Description: HTTP API built around resources and standard methods.
- Usage: `GET /users`, `POST /orders` for CRUD between client and server.

## GraphQL
- Description: Query language where the client picks the fields it needs.
- Usage: Screens that combine data from many resources.

## gRPC
- Description: Fast binary RPC using Protocol Buffers over HTTP/2.
- Usage: Service-to-service calls.

## WebSocket
- Description: Persistent two-way connection.
- Usage: Chat, live tracking, notifications.

## Server-Sent Events (SSE)
- Description: One-way stream from server to client over HTTP.
- Usage: Progress updates, live feeds.

## Webhook
- Description: HTTP call another system sends you when an event happens.
- Usage: Payment confirmations. Verify the signature.

## Request Validation / DTO
- Description: Checking the shape and values of incoming data.
- Usage: `class-validator`, Zod. Reject bad input early.

## Pagination
- Description: Returning large lists in parts (offset or cursor).
- Usage: `GET /products?limit=20&cursor=abc`

## API Versioning
- Description: Changing an API without breaking old clients.
- Usage: `/v1/users`, `/v2/users`

## OpenAPI / Swagger
- Description: Standard spec for documenting APIs.
- Usage: Interactive docs and client generation.

## Postman / Bruno
- Description: API clients.
- Usage: Manual testing and shared request collections.
