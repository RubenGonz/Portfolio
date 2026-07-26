import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { ContactSection } from "@/components/sections/ContactSection";

jest.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
// ContactSection reaches @/components/ui, which pulls @/navigation (ESM). Stub it.
jest.mock("@/navigation", () => ({ Link: ({ children }: { children: ReactNode }) => children }));

// AnimateIn (rendered inside) relies on IntersectionObserver.
beforeAll(() => {
  class MockIO {
    observe() {}
    disconnect() {}
  }
  (global as unknown as { IntersectionObserver: unknown }).IntersectionObserver = MockIO;
});

const contact = { headline: "Let's talk", subtext: "Reach out." };

async function fillAndSubmit() {
  await userEvent.type(screen.getByLabelText("emailLabel"), "a@b.com");
  await userEvent.type(screen.getByLabelText("messageLabel"), "Hello, this is a message.");
  await userEvent.click(screen.getByRole("button", { name: "send" }));
}

describe("ContactSection", () => {
  it("renders the headline and form fields", () => {
    render(<ContactSection contact={contact} />);
    expect(screen.getByText("Let's talk")).toBeInTheDocument();
    expect(screen.getByLabelText("emailLabel")).toBeInTheDocument();
    expect(screen.getByLabelText("messageLabel")).toBeInTheDocument();
  });

  it("posts to /api/contact and shows success", async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: true });
    global.fetch = fetchMock as unknown as typeof fetch;
    render(<ContactSection contact={contact} />);
    await fillAndSubmit();
    await waitFor(() => expect(screen.getByText("success")).toBeInTheDocument());
    expect(fetchMock).toHaveBeenCalledWith("/api/contact", expect.objectContaining({ method: "POST" }));
  });

  it("shows an error when the request fails", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false }) as unknown as typeof fetch;
    render(<ContactSection contact={contact} />);
    await fillAndSubmit();
    await waitFor(() => expect(screen.getByText("error")).toBeInTheDocument());
  });
});
