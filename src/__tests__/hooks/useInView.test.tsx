import { render, screen, act } from "@testing-library/react";
import { useInView } from "@/hooks/useInView";

let ioCallback: (entries: { isIntersecting: boolean }[]) => void = () => {};
let disconnected = false;

beforeEach(() => {
  disconnected = false;
  class MockIO {
    constructor(cb: (entries: { isIntersecting: boolean }[]) => void) {
      ioCallback = cb;
    }
    observe() {}
    disconnect() {
      disconnected = true;
    }
  }
  (global as unknown as { IntersectionObserver: unknown }).IntersectionObserver = MockIO;
});

// Attaches the hook's ref to a real node so the observer actually runs.
function Probe({ animateOut }: { animateOut?: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>({ animateOut });
  return (
    <div ref={ref} data-testid="probe">
      {inView ? "in" : "out"}
    </div>
  );
}

describe("useInView", () => {
  it("starts out of view", () => {
    render(<Probe />);
    expect(screen.getByTestId("probe")).toHaveTextContent("out");
  });

  it("reveals when the element intersects", () => {
    render(<Probe />);
    act(() => ioCallback([{ isIntersecting: true }]));
    expect(screen.getByTestId("probe")).toHaveTextContent("in");
  });

  it("disconnects after the first reveal when animateOut is false", () => {
    render(<Probe />);
    act(() => ioCallback([{ isIntersecting: true }]));
    expect(disconnected).toBe(true);
  });

  it("re-hides when leaving the viewport if animateOut is true", () => {
    render(<Probe animateOut />);
    act(() => ioCallback([{ isIntersecting: true }]));
    expect(screen.getByTestId("probe")).toHaveTextContent("in");
    act(() => ioCallback([{ isIntersecting: false }]));
    expect(screen.getByTestId("probe")).toHaveTextContent("out");
    expect(disconnected).toBe(false); // stays observing to toggle again
  });
});
