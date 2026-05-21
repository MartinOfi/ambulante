import { screen, fireEvent } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithProviders } from "@/shared/test-utils";
import type { User } from "@/shared/types/user";

import { AdminShell } from "./AdminShell";

const ADMIN_USER: User = {
  id: "user-1",
  email: "admin@example.com",
  role: "admin",
  displayName: "Admin User",
};

const baseProps = {
  activePath: "/admin/dashboard",
  user: ADMIN_USER,
  onSignOut: vi.fn(),
  children: <main data-testid="page-content">content</main>,
};

describe("AdminShell", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders page content", () => {
    renderWithProviders(<AdminShell {...baseProps} />);
    expect(screen.getByTestId("page-content")).toBeInTheDocument();
  });

  it("renders the user display name in the header", () => {
    renderWithProviders(<AdminShell {...baseProps} />);
    expect(screen.getByText("Admin User")).toBeInTheDocument();
  });

  it("falls back to email when displayName is undefined", () => {
    const user = { ...ADMIN_USER, displayName: undefined };
    renderWithProviders(<AdminShell {...baseProps} user={user} />);
    expect(screen.getByText("admin@example.com")).toBeInTheDocument();
  });

  it("calls onSignOut when sign-out button is clicked", () => {
    renderWithProviders(<AdminShell {...baseProps} />);
    fireEvent.click(screen.getByRole("button", { name: /cerrar sesión/i }));
    expect(baseProps.onSignOut).toHaveBeenCalledOnce();
  });

  it("renders the admin bottom nav landmark", () => {
    renderWithProviders(<AdminShell {...baseProps} />);
    expect(screen.getByRole("navigation", { name: /navegación admin/i })).toBeInTheDocument();
  });

  it("renders the Dashboard nav link with the correct href", () => {
    renderWithProviders(<AdminShell {...baseProps} />);
    expect(screen.getByRole("link", { name: /dashboard/i })).toHaveAttribute(
      "href",
      "/admin/dashboard",
    );
  });

  it("marks the active item with aria-current=page", () => {
    renderWithProviders(<AdminShell {...baseProps} activePath="/admin/orders" />);
    expect(screen.getByRole("link", { name: /pedidos/i })).toHaveAttribute("aria-current", "page");
  });
});
