import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OrderStatusTimeline } from "./OrderStatusTimeline";
import type { TimelineStep } from "./OrderStatusTimeline.types";

const STEPS: ReadonlyArray<TimelineStep> = [
  { key: "ENVIADO", label: "Enviado", timestamp: "20:14 hs" },
  { key: "RECIBIDO", label: "Recibido", timestamp: "20:14 hs" },
  { key: "ACEPTADO", label: "Aceptado", timestamp: "20:16 hs" },
  { key: "EN_CAMINO", label: "En camino" },
  { key: "FINALIZADO", label: "Finalizado" },
];

describe("OrderStatusTimeline", () => {
  describe("step rendering", () => {
    it("renders one li per step with data-testid step-<key>", () => {
      render(<OrderStatusTimeline steps={STEPS} currentKey="ACEPTADO" />);
      for (const step of STEPS) {
        expect(screen.getByTestId(`step-${step.key}`)).toBeInTheDocument();
      }
    });

    it("renders each step label", () => {
      render(<OrderStatusTimeline steps={STEPS} currentKey="ACEPTADO" />);
      for (const step of STEPS) {
        expect(screen.getByText(step.label)).toBeInTheDocument();
      }
    });

    it("renders timestamps when provided", () => {
      render(<OrderStatusTimeline steps={STEPS} currentKey="ACEPTADO" />);
      expect(screen.getAllByText("20:14 hs")).toHaveLength(2);
      expect(screen.getByText("20:16 hs")).toBeInTheDocument();
    });
  });

  describe("state attributes", () => {
    it("marks the current step with data-current=true", () => {
      render(<OrderStatusTimeline steps={STEPS} currentKey="ACEPTADO" />);
      expect(screen.getByTestId("step-ACEPTADO")).toHaveAttribute("data-current", "true");
    });

    it("marks steps before current as data-completed=true", () => {
      render(<OrderStatusTimeline steps={STEPS} currentKey="ACEPTADO" />);
      expect(screen.getByTestId("step-ENVIADO")).toHaveAttribute("data-completed", "true");
      expect(screen.getByTestId("step-RECIBIDO")).toHaveAttribute("data-completed", "true");
    });

    it("marks steps after current as data-completed=false and data-current=false", () => {
      render(<OrderStatusTimeline steps={STEPS} currentKey="ACEPTADO" />);
      const future = screen.getByTestId("step-EN_CAMINO");
      expect(future).toHaveAttribute("data-completed", "false");
      expect(future).toHaveAttribute("data-current", "false");
    });

    it("only one step has data-current=true", () => {
      render(<OrderStatusTimeline steps={STEPS} currentKey="ACEPTADO" />);
      const currents = STEPS.filter(
        (step) => screen.getByTestId(`step-${step.key}`).getAttribute("data-current") === "true",
      );
      expect(currents).toHaveLength(1);
    });
  });

  describe("terminal error state", () => {
    it("applies destructive styling when isTerminalError is true and key matches", () => {
      render(
        <OrderStatusTimeline
          steps={[{ key: "CANCELADO", label: "Cancelado", timestamp: "20:20 hs" }]}
          currentKey="CANCELADO"
          isTerminalError
        />,
      );
      const step = screen.getByTestId("step-CANCELADO");
      expect(step).toHaveAttribute("data-current", "true");
      expect(screen.getByText("Cancelado")).toHaveClass("text-destructive");
    });
  });

  describe("accessibility", () => {
    it("renders an ordered list with the provided aria-label", () => {
      render(
        <OrderStatusTimeline steps={STEPS} currentKey="ACEPTADO" ariaLabel="Progreso del pedido" />,
      );
      expect(screen.getByRole("list", { name: "Progreso del pedido" })).toBeInTheDocument();
    });
  });
});
