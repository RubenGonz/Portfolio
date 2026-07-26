import { render, screen } from "@testing-library/react";
import messages from "../../../messages/en.json";
import { StatusBadge } from "@/components/ui/StatusBadge";

jest.mock("next-intl", () => ({
  useTranslations: (namespace: keyof typeof messages) => (key: string) =>
    (messages[namespace] as Record<string, string>)[key] ?? key,
}));

describe("StatusBadge", () => {
  it("renders the translated label for the status", () => {
    render(<StatusBadge status="live" />);
    expect(screen.getByText(messages.status.live)).toBeInTheDocument();
  });

  it.each([
    ["live", "text-success"],
    ["completed", "text-success"],
    ["in-progress", "text-brand"],
    ["archived", "text-subtle"],
    ["not-started", "text-subtle"],
  ] as const)("styles %s with %s", (status, expectedClass) => {
    const { container } = render(<StatusBadge status={status} />);
    expect(container.firstChild).toHaveClass(expectedClass);
  });
});
