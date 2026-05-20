import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartDrawerModal } from "./CartDrawerModal";
import type { CartDrawerItem } from "@/features/cart/components/CartDrawer/CartDrawer.types";

const ITEMS: readonly CartDrawerItem[] = [
  {
    productId: "prod-1",
    productName: "Choripán simple",
    productPriceArs: 1500,
    quantity: 1,
  },
];

function buildProps(overrides: Partial<React.ComponentProps<typeof CartDrawerModal>> = {}) {
  return {
    open: true,
    onOpenChange: vi.fn(),
    items: ITEMS,
    total: 1500,
    isLoading: false,
    onIncrease: vi.fn(),
    onDecrease: vi.fn(),
    onRemove: vi.fn(),
    onClearCart: vi.fn(),
    onCheckout: vi.fn(),
    ...overrides,
  };
}

describe("CartDrawerModal", () => {
  it("does not render dialog content when open=false", () => {
    render(<CartDrawerModal {...buildProps({ open: false })} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByText("Choripán simple")).not.toBeInTheDocument();
  });

  it("renders dialog content when open=true", () => {
    render(<CartDrawerModal {...buildProps()} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Choripán simple")).toBeInTheDocument();
  });

  it("renders the drag handle as a visual affordance", () => {
    render(<CartDrawerModal {...buildProps()} />);
    // Drag handle is purely decorative (aria-hidden) — find it via the dialog tree
    const handle = screen.getByRole("dialog").querySelector('[aria-hidden="true"]');
    expect(handle).not.toBeNull();
    expect(handle).toHaveClass("rounded-full");
  });

  it("calls onOpenChange(false) when the close button is clicked", async () => {
    const onOpenChange = vi.fn();
    render(<CartDrawerModal {...buildProps({ onOpenChange })} />);

    await userEvent.click(screen.getByRole("button", { name: /cerrar pedido/i }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("calls onOpenChange(false) when Escape is pressed", async () => {
    const onOpenChange = vi.fn();
    render(<CartDrawerModal {...buildProps({ onOpenChange })} />);

    await userEvent.keyboard("{Escape}");

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("forwards onCheckout from the drawer's submit button", async () => {
    const onCheckout = vi.fn();
    render(<CartDrawerModal {...buildProps({ onCheckout })} />);

    await userEvent.click(screen.getByRole("button", { name: /enviar pedido/i }));

    expect(onCheckout).toHaveBeenCalledOnce();
  });

  it("exposes an sr-only dialog title for screen readers", () => {
    render(<CartDrawerModal {...buildProps()} />);
    // Radix requires aria-labelledby pointing at DialogTitle for a11y
    expect(screen.getByRole("dialog")).toHaveAccessibleName(/tu pedido/i);
  });
});
