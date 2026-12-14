# Caching and Storage

Explore caches and storage systems that make data access more efficient.

## Cache
- Description: Fast temporary copy of data.
- Usage: Reduce database load.

## Redis
- Description: In-memory data store.
- Usage: Cache, sessions, rate limits, queues.

## Cache-Aside
- Description: Read the cache first, fall back to the database, then store.
- Usage: The most common caching pattern.

## TTL
- Description: Time before cached data expires.
- Usage: Limit how stale data can get.

## Cache Invalidation
- Description: Removing outdated entries.
- Usage: Delete the key after an update.

## CDN
- Description: Servers near users that cache content.
- Usage: Images, static files. Cloudflare, CloudFront.

## Object Storage
- Description: Storage for files.
- Usage: S3, Cloudflare R2, MinIO.

## Presigned URL
- Description: Temporary link to upload or download a file.
- Usage: Clients transfer files directly to storage.
