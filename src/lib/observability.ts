import { trace } from "@opentelemetry/api";

let clientInitialized = false;

export function initClientObservability(): void {
  if (typeof window === "undefined" || clientInitialized) {
    return;
  }
  clientInitialized = true;

  // Datadog Browser RUM (ativado quando chaves estiverem no .env)
  const ddAppId = process.env.NEXT_PUBLIC_DD_APPLICATION_ID;
  const ddClientToken = process.env.NEXT_PUBLIC_DD_CLIENT_TOKEN;
  if (ddAppId && ddClientToken) {
    import("@datadog/browser-rum")
      .then(({ datadogRum }) => {
        datadogRum.init({
          applicationId: ddAppId,
          clientToken: ddClientToken,
          site: process.env.NEXT_PUBLIC_DD_SITE || "datadoghq.com",
          service: "cgr-construtora-web",
          env: process.env.NODE_ENV,
          sessionSampleRate: 100,
          sessionReplaySampleRate: 20,
          trackUserInteractions: true,
          trackResources: true,
          trackLongTasks: true,
        });
      })
      .catch(() => {
        // Silencioso em fallback local
      });
  }

  // New Relic Browser Agent (ativado quando credenciais estiverem no .env)
  const nrAccountId = process.env.NEXT_PUBLIC_NR_ACCOUNT_ID;
  const nrLicenseKey = process.env.NEXT_PUBLIC_NR_LICENSE_KEY;
  const nrAppId = process.env.NEXT_PUBLIC_NR_APPLICATION_ID;
  if (nrAccountId && nrLicenseKey && nrAppId) {
    import("@newrelic/browser-agent/loaders/browser-agent")
      .then(({ BrowserAgent }) => {
        new BrowserAgent({
          init: {
            distributed_tracing: { enabled: true },
            privacy: { cookies_enabled: true },
          },
          info: {
            beacon: "bam.nr-data.net",
            errorBeacon: "bam.nr-data.net",
            licenseKey: nrLicenseKey,
            applicationID: nrAppId,
            sa: 1,
          },
          loader_config: {
            accountID: nrAccountId,
            trustKey: process.env.NEXT_PUBLIC_NR_TRUST_KEY || nrAccountId,
            agentID: process.env.NEXT_PUBLIC_NR_AGENT_ID || nrAppId,
            licenseKey: nrLicenseKey,
            applicationID: nrAppId,
          },
        });
      })
      .catch(() => {
        // Silencioso em fallback local
      });
  }

  // OpenTelemetry Web Tracer (exporta OTLP HTTP quando endpoint estiver configurado)
  const otelEndpoint = process.env.NEXT_PUBLIC_OTEL_EXPORTER_OTLP_ENDPOINT;
  if (otelEndpoint) {
    Promise.all([
      import("@opentelemetry/sdk-trace-web"),
      import("@opentelemetry/exporter-trace-otlp-http"),
    ])
      .then(
        ([
          { WebTracerProvider, BatchSpanProcessor },
          { OTLPTraceExporter },
        ]) => {
          const provider = new WebTracerProvider({
            spanProcessors: [
              new BatchSpanProcessor(
                new OTLPTraceExporter({ url: otelEndpoint }),
              ),
            ],
          });
          provider.register();
        },
      )
      .catch(() => {
        // Silencioso em fallback local
      });
  }
}

export function trackEvent(
  name: string,
  attributes?: Record<string, string | number | boolean>,
): void {
  const tracer = trace.getTracer("cgr-construtora-web");
  const span = tracer.startSpan(name);
  if (attributes) {
    span.setAttributes(attributes);
  }
  span.end();
}
