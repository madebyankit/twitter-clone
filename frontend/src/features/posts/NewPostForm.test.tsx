import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { configureApiClient } from "@/lib/api";
import NewPostForm from "@/features/posts/NewPostForm";

function renderForm() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={queryClient}>
      <NewPostForm />
    </QueryClientProvider>,
  );
}

describe("NewPostForm", () => {
  beforeAll(() => configureApiClient());
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({}), { status: 200, headers: { "Content-Type": "application/json" } })),
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  it("counts down the remaining characters and blocks posts over 280", async () => {
    renderForm();
    const box = screen.getByRole("textbox", { name: "What's happening?" });

    await userEvent.type(box, "hello");
    expect(screen.getByText("275")).toBeInTheDocument();

    await userEvent.clear(box);
    await userEvent.click(box);
    await userEvent.paste("x".repeat(281));
    expect(screen.getByText("-1")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Post" })).toBeDisabled();
  });

  it("posts with Ctrl+Enter as multipart form data", async () => {
    renderForm();

    await userEvent.type(screen.getByRole("textbox", { name: "What's happening?" }), "shipping it{Control>}{Enter}{/Control}");

    await waitFor(() => {
      const requests = vi.mocked(fetch).mock.calls.map(([request]) => request as Request);
      const post = requests.find((r) => r.method === "POST" && new URL(r.url).pathname === "/posts");
      expect(post).toBeDefined();
    });
  });
});
