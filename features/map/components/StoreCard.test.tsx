import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { Store } from "@/shared/types/store";
import { StoreCard } from "./StoreCard";

const OPEN_STORE: Store = {
  id: "store-1",
  name: "Sushi Ambulante",
  kind: "food-truck",
  ownerId: "550e8400-e29b-41d4-a716-446655440000",
  status: "open",
  distanceMeters: 5,
  priceFromArs: 2800,
  location: { lat: -34.6, lng: -58.4 },
  tagline: "Fusión japonesa en la calle",
};

const CLOSED_STORE_NO_PRICE: Store = {
  ...OPEN_STORE,
  id: "store-2",
  status: "closed",
  priceFromArs: undefined,
};

describe("StoreCard", () => {
  describe("rendering", () => {
    it("shows the store name", () => {
      render(<StoreCard store={OPEN_STORE} />);
      expect(screen.getByText("Sushi Ambulante")).toBeInTheDocument();
    });

    it("shows the tagline when present", () => {
      render(<StoreCard store={OPEN_STORE} />);
      expect(screen.getByText("Fusión japonesa en la calle")).toBeInTheDocument();
    });

    it("shows the formatted distance", () => {
      render(<StoreCard store={OPEN_STORE} />);
      expect(screen.getByText("5 m")).toBeInTheDocument();
    });

    it("shows the 'desde' price for open stores", () => {
      render(<StoreCard store={OPEN_STORE} />);
      // Intl en es-AR formatea ARS como "$ 2.800" (con espacio non-breaking)
      const priceNode = screen.getByText(/2\.800/);
      expect(priceNode).toBeInTheDocument();
    });

    it("hides the 'Abierto' chip when store is not open", () => {
      render(<StoreCard store={CLOSED_STORE_NO_PRICE} />);
      expect(screen.queryByLabelText(/abierto/i)).not.toBeInTheDocument();
    });

    it("hides the price block when priceFromArs is undefined", () => {
      render(<StoreCard store={CLOSED_STORE_NO_PRICE} />);
      expect(screen.queryByText(/\$/)).not.toBeInTheDocument();
    });
  });

  describe("layout — single-line meta", () => {
    it("meta items (Abierto + distance + price) share the same row", () => {
      const { container } = render(<StoreCard store={OPEN_STORE} />);
      const metaRow = container.querySelector('[class*="tabular-nums"]')?.parentElement;
      expect(metaRow).toBeInTheDocument();
      // Verify there are dots as separators between meta items
      const dotCount = metaRow?.querySelectorAll('span[aria-hidden="true"]').length ?? 0;
      expect(dotCount).toBeGreaterThanOrEqual(2); // at least dot for status + dot before price
    });
  });

  describe("interaction", () => {
    it("calls onClick with the store id when clicked", async () => {
      const onClick = vi.fn();
      render(<StoreCard store={OPEN_STORE} onClick={onClick} />);
      await userEvent.click(screen.getByRole("button"));
      expect(onClick).toHaveBeenCalledWith("store-1");
    });

    it("does not throw when onClick is not provided", async () => {
      render(<StoreCard store={OPEN_STORE} />);
      await expect(userEvent.click(screen.getByRole("button"))).resolves.not.toThrow();
    });
  });
});
