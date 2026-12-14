# HTTP and Networking

Understand the protocols that connect clients, services, and servers.

## HTTP Methods
- Description: GET, POST, PUT, PATCH, DELETE.
- Usage: GET reads, POST creates, PUT replaces, PATCH updates partially, DELETE removes.

## Status Codes
- Description: Numbers describing the result of a request.
- Usage: 200 ok, 201 created, 400 bad request, 401 not authenticated, 403 forbidden, 404 not found, 409 conflict, 429 too many requests, 500 server error.

## Headers
- Description: Metadata on requests and responses.
- Usage: `Authorization`, `Content-Type`, `Cache-Control`.

## Cookies
- Description: Small data the browser stores and sends back.
- Usage: Sessions. Set `HttpOnly`, `Secure`, `SameSite`.

## CORS
- Description: Browser rule for requests across origins.
- Usage: Allow only your frontend domains.

## DNS
- Description: Turns domain names into IP addresses.
- Usage: Pointing `api.example.com` to your server.

## TCP / UDP
- Description: Transport protocols. TCP is reliable and ordered, UDP is faster with no guarantee.
- Usage: TCP for APIs and databases, UDP for video, games, DNS.

## TLS / HTTPS
- Description: Encryption for data in transit.
- Usage: Required on every public endpoint.

## Reverse Proxy
- Description: Server in front of your apps that forwards requests.
- Usage: Nginx, Traefik, Caddy for TLS and routing.

## Load Balancer
- Description: Spreads traffic across instances.
- Usage: Scaling and failover.
