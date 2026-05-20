import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithProviders } from "@/shared/test-utils";
import { useAvailabilityStore } from "@/features/store-shell/stores/availability.store";
import { StoreShellContainer } from "./StoreShell.container";

vi.mock("next/navigation", () => ({
  usePathname: () => "/store/dashboard",
  useRouter: () => ({ replace: vi.fn(), push: vi.fn(), back: vi.fn(), refresh: vi.fn() }),
}));

vi.mock("@/shared/hooks/useCurrentStoreQuery", () => ({
  useCurrentStoreQuery: () => ({
    data: {
      id: "store-1",
      name: "Sushi Ambulante",
      kind: "food-truck",
      ownerId: "550e8400-e29b-41d4-a716-446655440000",
      status: "open",
      distanceMeters: 0,
      location: null,
      validationStatus: "approved",
    },
    isSuccess: true,
    isLoading: false,
    isError: false,
  }),
}));

vi.mock("@/features/store-shell/hooks/useLocationPublishing", () => ({
  useLocationPublishing: () => ({ locationStatus: "idle" as const }),
}));

vi.mock("@/features/store-shell/hooks/useAvailability", () => {
  return {
    useAvailability: () => {
      const isAvailable = useAvailabilityStore.getState().isAvailable;
      return {
        isAvailable,
        isPending: false,
        toggle: vi.fn(),
        setAvailable: vi.fn(),
      };
    },
  };
});

describe("StoreShellContainer", () => {
  beforeEach(() => {
    useAvailabilityStore.setState({ isAvailable: false });
  });

  it("renders children", () => {
    renderWithProviders(
      <StoreShellContainer>
        <div data-testid="content">content</div>
      </StoreShellContainer>,
    );
    expect(screen.getByTestId("content")).toBeInTheDocument();
  });

  it("highlights the active route in nav", () => {
    renderWithProviders(
      <StoreShellContainer>
        <span />
      </StoreShellContainer>,
    );
    const activeLink = screen.getByRole("link", { name: /dashboard/i });
    expect(activeLink).toHaveAttribute("aria-current", "page");
  });

  it("reflects isAvailable=true from store", () => {
    useAvailabilityStore.setState({ isAvailable: true });
    renderWithProviders(
      <StoreShellContainer>
        <span />
      </StoreShellContainer>,
    );
    expect(screen.getByRole("switch")).toBeChecked();
  });

  it("reflects isAvailable=false from store", () => {
    renderWithProviders(
      <StoreShellContainer>
        <span />
      </StoreShellContainer>,
    );
    expect(screen.getByRole("switch")).not.toBeChecked();
  });
});
