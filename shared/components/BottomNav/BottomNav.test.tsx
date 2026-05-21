import { screen } from "@testing-library/react";
import { Map, ShoppingBag, User } from "lucide-react";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "@/shared/test-utils";

import { BottomNav } from "./BottomNav";
import type { NavItem } from "./BottomNav.types";

const fixtureItems: ReadonlyArray<NavItem> = [
  { key: "map", label: "Mapa", href: "/map", icon: Map },
  { key: "orders", label: "Pedidos", href: "/orders", icon: ShoppingBag },
  { key: "profile", label: "Perfil", href: "/profile", icon: User },
];

describe("BottomNav", () => {
  it("renders one link per item with its label", () => {
    renderWithProviders(
      <BottomNav items={fixtureItems} activePath="/map" ariaLabel="Navegación" />,
    );
    expect(screen.getByRole("link", { name: /mapa/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /pedidos/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /perfil/i })).toBeInTheDocument();
  });

  it("each link points to its href", () => {
    renderWithProviders(
      <BottomNav items={fixtureItems} activePath="/map" ariaLabel="Navegación" />,
    );
    expect(screen.getByRole("link", { name: /mapa/i })).toHaveAttribute("href", "/map");
    expect(screen.getByRole("link", { name: /pedidos/i })).toHaveAttribute("href", "/orders");
    expect(screen.getByRole("link", { name: /perfil/i })).toHaveAttribute("href", "/profile");
  });

  it("marks aria-current=page on the exact-match item", () => {
    renderWithProviders(
      <BottomNav items={fixtureItems} activePath="/orders" ariaLabel="Navegación" />,
    );
    expect(screen.getByRole("link", { name: /pedidos/i })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: /mapa/i })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: /perfil/i })).not.toHaveAttribute("aria-current");
  });

  it("marks aria-current=page on a prefix-match item (sub-route)", () => {
    renderWithProviders(
      <BottomNav items={fixtureItems} activePath="/orders/abc-123" ariaLabel="Navegación" />,
    );
    expect(screen.getByRole("link", { name: /pedidos/i })).toHaveAttribute("aria-current", "page");
  });

  it("marks no item as current when the path does not match any item", () => {
    renderWithProviders(
      <BottomNav items={fixtureItems} activePath="/settings" ariaLabel="Navegación" />,
    );
    for (const item of fixtureItems) {
      expect(screen.getByRole("link", { name: new RegExp(item.label, "i") })).not.toHaveAttribute(
        "aria-current",
      );
    }
  });

  it("exposes the nav landmark with the given ariaLabel", () => {
    renderWithProviders(
      <BottomNav
        items={fixtureItems}
        activePath="/map"
        ariaLabel="Navegación principal del cliente"
      />,
    );
    expect(
      screen.getByRole("navigation", { name: /navegación principal del cliente/i }),
    ).toBeInTheDocument();
  });
});
