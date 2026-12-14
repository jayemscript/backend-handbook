# Observability

Use logs, metrics, and traces to understand application behavior.

## Logging
- Description: Records of what happened.
- Usage: Structured JSON logs with Pino or Winston. No secrets.

## Metrics
- Description: Numbers over time.
- Usage: Error rate, latency, traffic. Prometheus.

## Tracing
- Description: Following one request across services.
- Usage: OpenTelemetry, Jaeger.

## Correlation ID
- Description: ID attached to every log for one request.
- Usage: Debugging across services.

## Dashboards and Alerts
- Description: Visual status and notifications when something breaks.
- Usage: Grafana.

## Error Tracking
- Description: Collects and groups exceptions.
- Usage: Sentry.
