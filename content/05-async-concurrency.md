# Async and Concurrency

Understand asynchronous work and safe coordination between operations.

## Async
- Description: Starting work without blocking while waiting for it.
- Usage: `await` on database and network calls.

## Promise
- Description: Object representing a future result.
- Usage: `Promise.all` runs independent tasks together.

## Event Loop
- Description: How Node.js handles many tasks on one main thread.
- Usage: Avoid heavy CPU work that blocks it.

## Worker Threads
- Description: Separate threads for CPU-heavy work.
- Usage: Image processing, large parsing.

## Race Condition
- Description: Result depends on which concurrent operation finishes first.
- Usage: Two buyers take the last item. Fix with atomic updates or locks.

## Atomic Operation
- Description: Happens completely or not at all, with nothing in between.
- Usage: `UPDATE items SET stock = stock - 1 WHERE id = 1 AND stock > 0`

## Optimistic Locking
- Description: Check a version number when saving.
- Usage: Conflicts are rare.

## Pessimistic Locking
- Description: Lock the row before changing it.
- Usage: `SELECT ... FOR UPDATE` when conflicts are likely.

## Distributed Lock
- Description: Lock shared by multiple instances.
- Usage: Only one instance runs a job. Often Redis-based.

## Deadlock
- Description: Two operations wait on each other forever.
- Usage: Lock resources in the same order.

## Idempotency
- Description: Repeating a request has the same effect as doing it once.
- Usage: Safe retries.

## Idempotency Key
- Description: Unique ID sent with a request so duplicates are detected.
- Usage: `Idempotency-Key: <uuid>` on payments and orders.
