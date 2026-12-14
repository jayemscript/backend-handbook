# Reliability

Learn techniques for keeping systems available and recovering from failures.

## Error Handling
- Description: Dealing with failures in a predictable way.
- Usage: Consistent error responses with no internal details.

## Timeout
- Description: Maximum time to wait.
- Usage: Set on every external call.

## Retry
- Description: Trying a failed operation again.
- Usage: Temporary errors only, with idempotency.

## Exponential Backoff and Jitter
- Description: Longer, randomized waits between retries.
- Usage: Avoid flooding a recovering service.

## Circuit Breaker
- Description: Stops calling a failing service for a while.
- Usage: Prevent failures from spreading.

## Graceful Shutdown
- Description: Finish current work before exiting.
- Usage: Deploys without dropped requests.

## Health Check
- Description: Endpoint reporting whether the app works.
- Usage: `/health/live`, `/health/ready`

## Backup and Restore
- Description: Copies of data and the way to recover them.
- Usage: Test restores, not just backups.
