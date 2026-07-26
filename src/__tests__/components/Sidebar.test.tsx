import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";

jest.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
jest.mock("@/navigation", () => ({
  Link: ({ children, ...rest }: { children: ReactNode }) => <a {...rest}>{children}</a>,
}));
// Leaf controls with their own next-themes / navigation deps — not under test here.
jest.mock("@/components/layout/ThemeSelector", () => ({ ThemeSelector: () => null }));
jest.mock("@/components/layout/LocaleSwitcher", () => ({ LocaleSwitcher: () => null }));

const navLinks = [
  { key: "projects", href: "/projects" },
  { key: "about", href: "/#about" },
];
const available = { available: true, label: "Available" };

function setup(open: boolean) {
  const setOpen = jest.fn();
  render(<Sidebar open={open} setOpen={setOpen} navLinks={navLinks} available={available} />);
  return { setOpen };
}

describe("Sidebar", () => {
  it("marks the panel inert when closed", () => {
    setup(false);
    expect(screen.getByRole("dialog", { hidden: true })).toHaveAttribute("inert");
  });

  it("is not inert when open", () => {
    setup(true);
    expect(screen.getByRole("dialog")).not.toHaveAttribute("inert");
  });

  it("closes when the close button is clicked", async () => {
    const { setOpen } = setup(true);
    await userEvent.click(screen.getByLabelText("closeMenu"));
    expect(setOpen).toHaveBeenCalledWith(false);
  });

  it("closes on Escape", async () => {
    const { setOpen } = setup(true);
    await userEvent.keyboard("{Escape}");
    expect(setOpen).toHaveBeenCalledWith(false);
  });
});
