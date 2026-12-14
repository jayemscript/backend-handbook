# Messaging and Microservices

Understand queues, events, and the services that process them.

## Monolith
- Description: One deployable application.
- Usage: Best default for small teams.

## Microservices
- Description: Independent services, each owning one area and its data.
- Usage: When teams or scaling needs differ.

## API Gateway
- Description: Single entry point to your services.
- Usage: Auth, routing, rate limiting.

## Message Queue
- Description: Holds tasks to be processed later.
- Usage: Emails, reports. RabbitMQ, BullMQ, SQS.

## Pub/Sub
- Description: One event delivered to many subscribers.
- Usage: `order.created` notifies billing and shipping.

## Kafka
- Description: Durable, replayable event log.
- Usage: High-volume event streaming.

## Dead Letter Queue
- Description: Where repeatedly failing messages go.
- Usage: Inspect and replay them.

## Outbox Pattern
- Description: Save the event in the same transaction as the data, publish later.
- Usage: Avoid lost events.

## Saga
- Description: Multi-service transaction with undo steps.
- Usage: Payment fails, so release the reserved stock.

## Eventual Consistency
- Description: Data becomes consistent after a short delay.
- Usage: Expected between services.

## Cron Job
- Description: Task that runs on a schedule.
- Usage: Nightly cleanup and reports.
