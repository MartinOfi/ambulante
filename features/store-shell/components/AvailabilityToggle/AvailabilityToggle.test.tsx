import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { renderWithProviders } from "@/shared/test-utils";
import { AvailabilityToggle } from "./AvailabilityToggle";

describe("AvailabilityToggle", () => {
  it("renders 'No disponible' label when unavailable", () => {
    renderWithProviders(<AvailabilityToggle isAvailable={false} onToggle={vi.fn()} />);
    expect(screen.getByText("No disponible")).toBeInTheDocument();
  });

  it("renders 'Disponible' label when available", () => {
    renderWithProviders(<AvailabilityToggle isAvailable={true} onToggle={vi.fn()} />);
    expect(screen.getByText("Disponible")).toBeInTheDocument();
  });

  it("calls onToggle when the switch is clicked", async () => {
    const onToggle = vi.fn();
    renderWithProviders(<AvailabilityToggle isAvailable={false} onToggle={onToggle} />);
    await userEvent.click(screen.getByRole("switch"));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it("switch is unchecked when unavailable", () => {
    renderWithProviders(<AvailabilityToggle isAvailable={false} onToggle={vi.fn()} />);
    expect(screen.getByRole("switch")).not.toBeChecked();
  });

  it("switch is checked when available", () => {
    renderWithProviders(<AvailabilityToggle isAvailable={true} onToggle={vi.fn()} />);
    expect(screen.getByRole("switch")).toBeChecked();
  });

  it("does not show any GPS chip when locationStatus is idle", () => {
    renderWithProviders(
      <AvailabilityToggle isAvailable={true} locationStatus="idle" onToggle={vi.fn()} />,
    );
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.queryByText(/GPS/)).not.toBeInTheDocument();
  });

  it("does not show GPS chip when locationStatus is publishing (silent state)", () => {
    renderWithProviders(
      <AvailabilityToggle isAvailable={true} locationStatus="publishing" onToggle={vi.fn()} />,
    );
    expect(screen.queryByText(/GPS/)).not.toBeInTheDocument();
  });

  it("does not show GPS chip when locationStatus is stale (silent state)", () => {
    renderWithProviders(
      <AvailabilityToggle isAvailable={true} locationStatus="stale" onToggle={vi.fn()} />,
    );
    expect(screen.queryByText(/GPS/)).not.toBeInTheDocument();
  });

  it("shows error chip with role=alert when locationStatus is error", () => {
    renderWithProviders(
      <AvailabilityToggle isAvailable={true} locationStatus="error" onToggle={vi.fn()} />,
    );
    const alert = screen.getByRole("alert");
    expect(alert).toBeInTheDocument();
    expect(alert.textContent).toContain("Error de GPS");
  });

  it("error chip uses destructive token class", () => {
    renderWithProviders(
      <AvailabilityToggle isAvailable={true} locationStatus="error" onToggle={vi.fn()} />,
    );
    const alert = screen.getByRole("alert");
    expect(alert.className).toContain("text-destructive");
  });

  it("does not call onToggle when disabled", async () => {
    const onToggle = vi.fn();
    renderWithProviders(<AvailabilityToggle isAvailable={false} onToggle={onToggle} disabled />);
    await userEvent.click(screen.getByRole("switch"));
    expect(onToggle).not.toHaveBeenCalled();
  });

  it("switch has disabled attribute when disabled prop is true", () => {
    renderWithProviders(<AvailabilityToggle isAvailable={false} onToggle={vi.fn()} disabled />);
    expect(screen.getByRole("switch")).toBeDisabled();
  });

  it("switch has an accessible label that reflects state", () => {
    const { rerender } = renderWithProviders(
      <AvailabilityToggle isAvailable={false} onToggle={vi.fn()} />,
    );
    expect(screen.getByRole("switch")).toHaveAccessibleName("No disponible");

    rerender(<AvailabilityToggle isAvailable={true} onToggle={vi.fn()} />);
    expect(screen.getByRole("switch")).toHaveAccessibleName("Disponible");
  });
});
