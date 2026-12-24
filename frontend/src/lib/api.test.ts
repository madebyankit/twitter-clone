import { client } from "@/api-client/client.gen";
import { getUserProfile, login } from "@/api-client";
import { ApiError, configureApiClient } from "@/lib/api";

function respondWith(status: number, body: unknown) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } })),
  );
}

describe("API client errors", () => {
  beforeAll(() => configureApiClient());
  afterEach(() => vi.unstubAllGlobals());

  it("turns an app error body into an ApiError with its message and status", async () => {
    respondWith(404, { code: "not_found", message: "User not found.", details: {} });

    const error = await getUserProfile({ query: { q: "nobody" }, throwOnError: true }).catch((e) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect(error.message).toBe("User not found.");
    expect(error.status).toBe(404);
  });

  it("uses the first message of a FastAPI validation error", async () => {
    respondWith(422, { detail: [{ msg: "String should have at least 1 character" }] });

    const error = await getUserProfile({ query: { q: "" }, throwOnError: true }).catch((e) => e);

    expect(error.message).toBe("String should have at least 1 character");
  });

  it("sends the stored token as a bearer header", async () => {
    respondWith(200, {});
    localStorage.setItem("token", "abc.def.ghi");

    await getUserProfile({ query: { q: "ann" } });

    const request = vi.mocked(fetch).mock.calls[0][0] as Request;
    expect(request.headers.get("Authorization")).toBe("Bearer abc.def.ghi");
    expect(client.getConfig().baseUrl).toBe("http://localhost:8000");
  });

  it("keeps the session when a request without a token gets 401 (e.g. wrong password)", async () => {
    respondWith(401, { code: "unauthenticated", message: "Incorrect username or password.", details: {} });
    localStorage.setItem("token", "abc.def.ghi");

    const error = await login({ body: { username: "ann", password: "wrong" }, throwOnError: true }).catch((e) => e);

    expect(error.message).toBe("Incorrect username or password.");
    expect(localStorage.getItem("token")).toBe("abc.def.ghi");
  });
});
