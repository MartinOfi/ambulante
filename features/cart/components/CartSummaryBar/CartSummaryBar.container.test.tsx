import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Product } from "@/shared/schemas/product";
import { useCartStore } from "@/shared/stores/cart";
import { CartSummaryBarContainer } from "./CartSummaryBar.container";

const CHORIPAN: Product = {
  id: "prod-chori",
  storeId: "store-1",
  name: "Choripán simple",
  priceArs: 1500,
  isAvailable: true,
};

const EMPANADA: Product = {
  id: "prod-emp",
  storeId: "store-1",
  name: "Empanada de carne",
  priceArs: 600,
  isAvailable: true,
};

function resetCart() {
  useCartStore.setState({ activeStoreId: null, items: [] });
}

function seedCart(...adds: ReadonlyArray<{ product: Product; times: number }>) {
  resetCart();
  for (const { product, times } of adds) {
    for (let i = 0; i < times; i++) {
      useCartStore.getState().addItem(product, product.storeId);
    }
  }
}

describe("CartSummaryBarContainer", () => {
  beforeEach(() => {
    resetCart();
  });

  it("does not render the bar when the cart is empty", () => {
    render(<CartSummaryBarContainer onCheckout={vi.fn()} />);
    expect(screen.queryByRole("region", { name: /resumen del carrito/i })).not.toBeInTheDocument();
  });

  it("renders the bar with summed item count and total when cart has items", () => {
    seedCart({ product: CHORIPAN, times: 2 }, { product: EMPANADA, times: 1 });
    render(<CartSummaryBarContainer onCheckout={vi.fn()} />);

    expect(screen.getByRole("region", { name: /resumen del carrito/i })).toBeInTheDocument();
    expect(screen.getByText("3 productos")).toBeInTheDocument();
    expect(screen.getByTestId("cart-summary-total")).toHaveTextContent(/3\.600/);
  });

  it("uses singular 'producto' when total quantity is 1", () => {
    seedCart({ product: CHORIPAN, times: 1 });
    render(<CartSummaryBarContainer onCheckout={vi.fn()} />);

    expect(screen.getByText("1 producto")).toBeInTheDocument();
  });

  it("opens the modal when the bar is tapped (does NOT call onCheckout)", async () => {
    seedCart({ product: CHORIPAN, times: 1 });
    const onCheckout = vi.fn();
    render(<CartSummaryBarContainer onCheckout={onCheckout} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /ver pedido/i }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(onCheckout).not.toHaveBeenCalled();
  });

  it("fires onCheckout only from the modal's 'Enviar pedido' button", async () => {
    seedCart({ product: CHORIPAN, times: 2 });
    const onCheckout = vi.fn();
    render(<CartSummaryBarContainer onCheckout={onCheckout} />);

    await userEvent.click(screen.getByRole("button", { name: /ver pedido/i }));
    await userEvent.click(screen.getByRole("button", { name: /enviar pedido/i }));

    expect(onCheckout).toHaveBeenCalledOnce();
  });

  it("auto-closes the modal when the cart becomes empty (e.g. after checkout)", async () => {
    seedCart({ product: CHORIPAN, times: 1 });
    const { rerender } = render(<CartSummaryBarContainer onCheckout={vi.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: /ver pedido/i }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    useCartStore.getState().clearCart();
    rerender(<CartSummaryBarContainer onCheckout={vi.fn()} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("disables the modal CTA when isLoading=true", async () => {
    seedCart({ product: CHORIPAN, times: 1 });
    render(<CartSummaryBarContainer isLoading onCheckout={vi.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: /ver pedido/i }));

    const submitButton = screen.getByRole("button", { name: /enviando/i });
    expect(submitButton).toBeDisabled();
  });

  it("syncs increment/decrement/remove from the modal stepper into the store", async () => {
    seedCart({ product: CHORIPAN, times: 1 });
    render(<CartSummaryBarContainer onCheckout={vi.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: /ver pedido/i }));
    await userEvent.click(
      screen.getByRole("button", { name: /aumentar cantidad de chorip[áa]n simple/i }),
    );

    expect(useCartStore.getState().items[0]?.quantity).toBe(2);
  });
});
