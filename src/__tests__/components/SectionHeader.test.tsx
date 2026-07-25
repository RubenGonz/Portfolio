import { render, screen } from "@testing-library/react";
import { SectionHeader } from "@/components/ui/SectionHeader";

describe("SectionHeader", () => {
  it("renders the label", () => {
    render(<SectionHeader label="Projects" />);
    expect(screen.getByText("Projects")).toBeInTheDocument();
  });

  it("renders a visually-hidden heading when srTitle is given", () => {
    render(<SectionHeader label="Projects" srTitle="My projects" />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent("My projects");
    expect(heading).toHaveClass("sr-only");
  });

  it("renders no heading without srTitle", () => {
    render(<SectionHeader label="Projects" />);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it("hides the decorative label row from assistive tech", () => {
    render(<SectionHeader label="Projects" />);
    expect(screen.getByText("Projects").closest("[aria-hidden]")).not.toBeNull();
  });
});
