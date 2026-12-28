import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import PlaqueThresholdCalculator from "@/components/lipids/PlaqueThresholdCalculator";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("plaque measurement calculator", () => {
  it("assesses a 50% focal bulge with live inputs and clears the saved measurements", () => {
    render(<PlaqueThresholdCalculator storageId="test" />);
    fireEvent.change(screen.getByLabelText("IMT / diffuse wall thickness (mm)"), { target: { value: "0.8" } });
    fireEvent.change(screen.getByLabelText("Focal wall thickness (mm)"), { target: { value: "1.2" } });
    fireEvent.change(screen.getByLabelText("Focal lumen encroachment (mm)"), { target: { value: "0.1" } });
    fireEvent.change(screen.getByLabelText("Adjacent normal wall IMT (mm)"), { target: { value: "0.8" } });
    expect(screen.getByRole("status")).toHaveTextContent("Plaque threshold met");
    expect(screen.getByRole("status")).toHaveTextContent("50.00%");
    fireEvent.click(screen.getByRole("button", { name: "Reset measurements" }));
    expect(screen.getByLabelText("Focal wall thickness (mm)")).toHaveValue("");
    expect(JSON.parse(localStorage.getItem("plaque-measurements:test") ?? "null")).toEqual({ imt: "", focalThickness: "", encroachment: "", adjacentWall: "" });
  });
});