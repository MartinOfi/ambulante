import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductImage } from "./ProductImage";

describe("ProductImage", () => {
  describe("placeholder rendering", () => {
    it("renders placeholder when src is undefined", () => {
      render(<ProductImage alt="Sushi roll" />);
      expect(screen.getByTestId("product-image-placeholder")).toBeInTheDocument();
    });

    it("renders placeholder when src is empty string", () => {
      render(<ProductImage src="" alt="Sushi roll" />);
      expect(screen.getByTestId("product-image-placeholder")).toBeInTheDocument();
    });

    it("placeholder exposes alt text via role+aria-label for a11y", () => {
      render(<ProductImage alt="Sushi roll" />);
      const placeholder = screen.getByRole("img", { name: "Sushi roll" });
      expect(placeholder).toBeInTheDocument();
    });
  });

  describe("frame composition", () => {
    it("applies square aspect ratio by default", () => {
      render(<ProductImage alt="x" />);
      expect(screen.getByTestId("product-image-frame")).toHaveClass("aspect-square");
    });

    it("applies 4/3 aspect ratio when requested", () => {
      render(<ProductImage alt="x" aspect="4/3" />);
      expect(screen.getByTestId("product-image-frame")).toHaveClass("aspect-[4/3]");
    });

    it("applies 16/9 aspect ratio when requested", () => {
      render(<ProductImage alt="x" aspect="16/9" />);
      expect(screen.getByTestId("product-image-frame")).toHaveClass("aspect-[16/9]");
    });

    it("applies rounded-lg by default", () => {
      render(<ProductImage alt="x" />);
      expect(screen.getByTestId("product-image-frame")).toHaveClass("rounded-lg");
    });

    it("applies custom radius when requested", () => {
      render(<ProductImage alt="x" rounded="2xl" />);
      expect(screen.getByTestId("product-image-frame")).toHaveClass("rounded-2xl");
    });

    it("forwards sizeClassName to the frame", () => {
      render(<ProductImage alt="x" sizeClassName="size-14" />);
      expect(screen.getByTestId("product-image-frame")).toHaveClass("size-14");
    });

    it("forwards custom className", () => {
      render(<ProductImage alt="x" className="custom-frame" />);
      expect(screen.getByTestId("product-image-frame")).toHaveClass("custom-frame");
    });

    it("frame always reserves space with relative+overflow-hidden (CLS prevention)", () => {
      render(<ProductImage alt="x" />);
      const frame = screen.getByTestId("product-image-frame");
      expect(frame).toHaveClass("relative");
      expect(frame).toHaveClass("overflow-hidden");
    });
  });

  describe("real image rendering", () => {
    it("renders next/image when src is provided", () => {
      render(<ProductImage src="https://example.com/p.jpg" alt="Sushi roll" />);
      expect(screen.queryByTestId("product-image-placeholder")).not.toBeInTheDocument();
      expect(screen.getByAltText("Sushi roll")).toBeInTheDocument();
    });
  });
});
