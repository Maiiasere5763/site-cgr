export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const otelEndpoint = process.env.OTEL_EXPORTER_OTLP_ENDPOINT;
    if (otelEndpoint) {
      const { NodeSDK } = await import("@opentelemetry/sdk-node");
      const { OTLPTraceExporter } = await import(
        "@opentelemetry/exporter-trace-otlp-http"
      );
      const sdk = new NodeSDK({
        serviceName: "cgr-construtora-web",
        traceExporter: new OTLPTraceExporter({ url: otelEndpoint }),
      });
      sdk.start();
    }

    const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
    if (sentryDsn) {
      const Sentry = await import("@sentry/nextjs");
      Sentry.init({
        dsn: sentryDsn,
        tracesSampleRate: 0.2,
      });
    }
  }
}
