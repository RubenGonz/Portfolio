import { render, screen } from "@testing-library/react";
import { Tag } from "@/components/ui/Tag";

describe("Tag", () => {
  it("renders its children", () => {
    render(<Tag>Next.js</Tag>);
    expect(screen.getByText("Next.js")).toBeInTheDocument();
  });

  it("renders as an inline span with the bordered style", () => {
    render(<Tag>TypeScript</Tag>);
    const tag = screen.getByText("TypeScript");
    expect(tag.tagName).toBe("SPAN");
    expect(tag).toHaveClass("border");
  });
});
