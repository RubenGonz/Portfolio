import { render, screen, act, fireEvent } from "@testing-library/react";
import { AboutSection } from "@/components/sections/AboutSection";
import type { TimelineEntry } from "@/types";

// next-intl is ESM; the section only needs labels, so echo the key back.
jest.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

// AboutSection reaches @/components/ui (barrel), which pulls in @/navigation →
// next-intl/navigation (ESM Jest can't parse). Stub the navigation module.
jest.mock("@/navigation", () => ({
  Link: ({ children }: { children: React.ReactNode }) => children,
  redirect: () => {},
  usePathname: () => "/",
  useRouter: () => ({}),
  getPathname: () => "/",
}));

// AnimateIn (rendered inside AboutSection) relies on IntersectionObserver, and
// the rotation effect reads window.matchMedia — neither exists in jsdom.
beforeAll(() => {
  class MockIO {
    observe() {}
    disconnect() {}
  }
  (global as unknown as { IntersectionObserver: unknown }).IntersectionObserver = MockIO;
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }));
});

const items: TimelineEntry[] = [
  { id: "a", year: "2020", title: "First entry", subtitle: null, paragraphs: ["Para one alpha"], current: false, order: 0 },
  { id: "b", year: "2026", title: "Second entry", subtitle: "sub", paragraphs: ["Para two beta"], current: true, order: 1 },
];

describe("AboutSection", () => {
  it("renders the first entry's paragraphs by default", () => {
    render(<AboutSection items={items} />);
    expect(screen.getByText("Para one alpha")).toBeInTheDocument();
  });

  it("renders every timeline entry as a selectable button", () => {
    render(<AboutSection items={items} />);
    expect(screen.getByText("First entry")).toBeInTheDocument();
    expect(screen.getByText("Second entry")).toBeInTheDocument();
  });

  it("switches to an entry's paragraphs after the fade when selected", () => {
    jest.useFakeTimers();
    try {
      render(<AboutSection items={items} />);
      fireEvent.click(screen.getByText("Second entry"));
      act(() => {
        jest.advanceTimersByTime(250); // FADE_MS
      });
      expect(screen.getByText("Para two beta")).toBeInTheDocument();
      expect(screen.queryByText("Para one alpha")).not.toBeInTheDocument();
    } finally {
      jest.useRealTimers();
    }
  });
});
