import { render, screen, act } from "@testing-library/react";
import { Toaster, toast } from "@/components/admin/Toast";

describe("Toast", () => {
  it("renders nothing when there are no toasts", () => {
    const { container } = render(<Toaster />);
    expect(container).toBeEmptyDOMElement();
  });

  it("shows a fired toast and auto-dismisses it after 4s", () => {
    jest.useFakeTimers();
    try {
      render(<Toaster />);
      act(() => {
        toast("Something failed");
      });
      expect(screen.getByText("Something failed")).toBeInTheDocument();

      act(() => {
        jest.advanceTimersByTime(4000);
      });
      expect(screen.queryByText("Something failed")).not.toBeInTheDocument();
    } finally {
      jest.useRealTimers();
    }
  });
});
