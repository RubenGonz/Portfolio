import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChipEditor } from "@/components/admin/ChipEditor";

const placeholder = /type and press enter/i;

describe("ChipEditor", () => {
  it("adds a chip on Enter", async () => {
    render(<ChipEditor label="Tags" name="tags" />);
    await userEvent.type(screen.getByPlaceholderText(placeholder), "React{Enter}");
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("ignores duplicate chips", async () => {
    render(<ChipEditor label="Tags" name="tags" defaultValue={["React"]} />);
    await userEvent.type(screen.getByPlaceholderText(placeholder), "React{Enter}");
    expect(screen.getAllByText("React")).toHaveLength(1);
  });

  it("removes the last chip on Backspace when the input is empty", async () => {
    render(<ChipEditor label="Tags" name="tags" defaultValue={["React", "Vue"]} />);
    const input = screen.getByPlaceholderText(placeholder);
    input.focus();
    await userEvent.keyboard("{Backspace}");
    expect(screen.queryByText("Vue")).not.toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("keeps the hidden input in sync with the chips", () => {
    const { container } = render(<ChipEditor label="Tags" name="tags" defaultValue={["A", "B"]} />);
    const hidden = container.querySelector('input[type="hidden"][name="tags"]') as HTMLInputElement;
    expect(hidden.value).toBe("A\nB");
  });
});
