import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartDrawer } from "./CartDrawer";
import type { CartDrawerItem } from "./CartDrawer.types";

const CHORI: CartDrawerItem = {
  productId: "prod-chori",
  productName: "Choripán simple",
  productPriceArs: 1500,
  quantity: 2,
};

const EMP: CartDrawerItem = {
  productId: "prod-emp",
  productName: "Empanada de carne",
  productPriceArs: 600,
  quantity: 1,
};

function buildProps(overrides: Partial<React.ComponentProps<typeof CartDrawer>> = {}) {
  return {
    items: [CHORI, EMP],
    total: 3600,
    isLoading: false,
    onIncrease: vi.fn(),
    onDecrease: vi.fn(),
    onRemove: vi.fn(),
    onClearCart: vi.fn(),
    onCheckout: vi.fn(),
    ...overrides,
  };
}

describe("CartDrawer", () => {
  it("renders null when items is empty", () => {
    const { container } = render(<CartDrawer {...buildProps({ items: [] })} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders title and distinct count (plural)", () => {
    render(<CartDrawer {...buildProps()} />);
    expect(screen.getByRole("heading", { name: /tu pedido/i })).toBeInTheDocument();
    expect(screen.getByText("2 productos")).toBeInTheDocument();
  });

  it("uses singular 'producto' when only one distinct product", () => {
    render(<CartDrawer {...buildProps({ items: [CHORI], total: 3000 })} />);
    expect(screen.getByText("1 producto")).toBeInTheDocument();
  });

  it("does not render the close button when onClose is not provided", () => {
    render(<CartDrawer {...buildProps()} />);
    expect(screen.queryByRole("button", { name: /cerrar pedido/i })).not.toBeInTheDocument();
  });

  it("renders the close button when onClose is provided and calls it on click", async () => {
    const onClose = vi.fn();
    render(<CartDrawer {...buildProps({ onClose })} />);

    await userEvent.click(screen.getByRole("button", { name: /cerrar pedido/i }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("shows formatted total via data-testid='cart-total'", () => {
    render(<CartDrawer {...buildProps({ total: 3600 })} />);
    expect(screen.getByTestId("cart-total")).toHaveTextContent(/3\.600/);
  });

  it("calls onIncrease when stepper '+' is clicked", async () => {
    const onIncrease = vi.fn();
    render(<CartDrawer {...buildProps({ onIncrease })} />);

    await userEvent.click(
      screen.getByRole("button", { name: /aumentar cantidad de chorip[áa]n simple/i }),
    );
    expect(onIncrease).toHaveBeenCalledWith("prod-chori");
  });

  it("calls onDecrease when stepper '−' is clicked", async () => {
    const onDecrease = vi.fn();
    render(<CartDrawer {...buildProps({ onDecrease })} />);

    await userEvent.click(
      screen.getByRole("button", { name: /disminuir cantidad de chorip[áa]n simple/i }),
    );
    expect(onDecrease).toHaveBeenCalledWith("prod-chori");
  });

  it("calls onRemove when the per-item X is clicked", async () => {
    const onRemove = vi.fn();
    render(<CartDrawer {...buildProps({ onRemove })} />);

    await userEvent.click(
      screen.getByRole("button", { name: /eliminar chorip[áa]n simple del pedido/i }),
    );
    expect(onRemove).toHaveBeenCalledWith("prod-chori");
  });

  it("calls onClearCart when 'Vaciar pedido' is clicked", async () => {
    const onClearCart = vi.fn();
    render(<CartDrawer {...buildProps({ onClearCart })} />);

    await userEvent.click(screen.getByRole("button", { name: /vaciar pedido/i }));
    expect(onClearCart).toHaveBeenCalledOnce();
  });

  it("calls onCheckout when 'Enviar pedido' is clicked", async () => {
    const onCheckout = vi.fn();
    render(<CartDrawer {...buildProps({ onCheckout })} />);

    await userEvent.click(screen.getByRole("button", { name: /enviar pedido/i }));
    expect(onCheckout).toHaveBeenCalledOnce();
  });

  it("shows 'Enviando…' and disables the CTA when isLoading=true", () => {
    render(<CartDrawer {...buildProps({ isLoading: true })} />);

    const submit = screen.getByRole("button", { name: /enviando/i });
    expect(submit).toBeDisabled();
  });

  it("renders the per-line total formatted with quantity (e.g. 2 × 1500 = 3.000)", () => {
    render(<CartDrawer {...buildProps()} />);

    const choriRow = screen.getByText("Choripán simple").closest("li");
    expect(choriRow).not.toBeNull();
    // Line total: 2 × 1.500 = 3.000
    expect(choriRow).toHaveTextContent(/3\.000/);
  });

  it("announces quantity changes per item via aria-live", () => {
    render(<CartDrawer {...buildProps()} />);

    const choriQuantity = screen
      .getByRole("group", { name: /cantidad de chorip[áa]n simple/i })
      .querySelector('[aria-live="polite"]');

    expect(choriQuantity).not.toBeNull();
    expect(choriQuantity).toHaveTextContent("2");
  });
});
