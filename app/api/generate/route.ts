import { normalizeGeneratedDesign, parseDetectorInput } from "@/lib/generation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const input = parseDetectorInput(payload);
    const inferenceApiUrl = process.env.INFERENCE_API_URL;

    if (!inferenceApiUrl) {
      return Response.json(
        normalizeGeneratedDesign(null, input, "local", {
          fallbackReason: "Inference endpoint is not configured.",
        }),
      );
    }

    try {
      const controller = new AbortController();
      // Remote results can take a bit, so keep the server wait generous.
      const timeout = setTimeout(() => controller.abort(), 90_000);
      const inferencePredictUrl = new URL("/predict", inferenceApiUrl).toString();
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        Accept: "application/json",
      };

      let inferenceResponse: Response;

      try {
        inferenceResponse = await fetch(inferencePredictUrl, {
          method: "POST",
          headers,
          body: JSON.stringify(input),
          cache: "no-store",
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeout);
      }

      if (!inferenceResponse.ok) {
        throw new Error(`Inference service returned ${inferenceResponse.status}`);
      }

      const inferencePayload = (await inferenceResponse.json()) as unknown;
      const designCandidate =
        typeof inferencePayload === "object" &&
        inferencePayload !== null &&
        "design" in inferencePayload
          ? (inferencePayload as { design: unknown }).design
          : inferencePayload;

      return Response.json(
        normalizeGeneratedDesign(designCandidate, input, "live", {
          inferenceApiUrl: inferencePredictUrl,
        }),
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Inference request failed unexpectedly.";

      return Response.json(
        {
          error: `Generation request failed: ${message}`,
        },
        { status: 502 },
      );
    }
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Invalid generate request payload.",
      },
      { status: 400 },
    );
  }
}
