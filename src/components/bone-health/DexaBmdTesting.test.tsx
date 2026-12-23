import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import DexaBmdTesting from "./DexaBmdTesting";
import {
  DEXA_DIABETES_ADULT_FRACTURE,
  DEXA_DIABETES_ADULTS_65,
  DEXA_DIABETES_NEW_IN_2027,
  DEXA_DIABETES_POSTMENOPAUSAL_OR_MEN_50,
  DEXA_DIABETES_RISK_FACTORS,
} from "@/data/dexa-bmd-testing";

afterEach(cleanup);

const fillAge = (value: string) => {
  fireEvent.change(screen.getByLabelText("Age (years)"), { target: { value } });
};

describe("DexaBmdTesting diabetes indications", () => {
  it("renders every diabetes DEXA criterion in the indication reference", () => {
    render(<DexaBmdTesting />);

    expect(screen.getByRole("heading", { name: "Diabetes" })).toBeInTheDocument();
    expect(screen.getByText(DEXA_DIABETES_ADULTS_65, { exact: false })).toBeInTheDocument();
    expect(screen.getByText("OR")).toBeInTheDocument();
    expect(screen.getByText(DEXA_DIABETES_POSTMENOPAUSAL_OR_MEN_50, { exact: false })).toBeInTheDocument();
    expect(screen.getByText(DEXA_DIABETES_NEW_IN_2027)).toBeInTheDocument();

    for (const factor of DEXA_DIABETES_RISK_FACTORS) {
      expect(screen.getByText(factor.label, { exact: false })).toBeInTheDocument();
    }
  });

  it("keeps the existing ISCD indication criteria visible", () => {
    render(<DexaBmdTesting />);

    expect(screen.getByText("All women aged 65 years or older", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("All men aged 70 years or older", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("Fragility fracture", { exact: false })).toBeInTheDocument();
    expect(
      screen.getByText("Currently receiving pharmacologic osteoporosis therapy", { exact: false }),
    ).toBeInTheDocument();
  });

  it("indicates DXA for an adult with diabetes aged ≥65 without additional risk factors", () => {
    render(<DexaBmdTesting />);

    fireEvent.click(screen.getByRole("button", { name: "male" }));
    fillAge("65");
    fireEvent.click(screen.getByRole("checkbox", { name: "Diabetes" }));

    expect(screen.getByText("DXA/BMD testing indicated")).toBeInTheDocument();
    expect(screen.getAllByText(DEXA_DIABETES_ADULTS_65, { exact: false }).length).toBeGreaterThan(1);
  });

  it("indicates DXA for a postmenopausal woman with diabetes and substantial or rapid weight loss", () => {
    render(<DexaBmdTesting />);

    fireEvent.click(screen.getByRole("button", { name: "female" }));
    fillAge("57");
    fireEvent.click(screen.getByRole("button", { name: "Postmenopausal" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Diabetes" }));
    fireEvent.click(screen.getByRole("checkbox", { name: /Substantial or rapid weight loss/ }));

    expect(screen.getByText("DXA/BMD testing indicated")).toBeInTheDocument();
    expect(screen.getAllByText("Substantial or rapid weight loss").length).toBeGreaterThan(1);
    expect(screen.getAllByText(DEXA_DIABETES_NEW_IN_2027).length).toBeGreaterThan(0);
  });

  it("indicates DXA for a man aged ≥50 with diabetes and prednisone >2.5 mg/day for ≥3 months", () => {
    render(<DexaBmdTesting />);

    fireEvent.click(screen.getByRole("button", { name: "male" }));
    fillAge("51");
    fireEvent.click(screen.getByRole("checkbox", { name: "Diabetes" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Prednisone >2.5 mg/day for ≥3 months" }));

    expect(screen.getByText("DXA/BMD testing indicated")).toBeInTheDocument();
    expect(screen.getAllByText("Prednisone >2.5 mg/day for ≥3 months").length).toBeGreaterThan(1);
  });

  it("indicates DXA for a man aged ≥50 with diabetes, A1C >8%, and adult fracture history", () => {
    render(<DexaBmdTesting />);

    fireEvent.click(screen.getByRole("button", { name: "male" }));
    fillAge("60");
    fireEvent.click(screen.getByRole("checkbox", { name: "Diabetes" }));
    fireEvent.click(screen.getByRole("checkbox", { name: DEXA_DIABETES_ADULT_FRACTURE }));
    fireEvent.click(screen.getByRole("checkbox", { name: "A1C >8%" }));

    expect(screen.getByText("DXA/BMD testing indicated")).toBeInTheDocument();
    expect(screen.getAllByText(DEXA_DIABETES_ADULT_FRACTURE).length).toBeGreaterThan(1);
    expect(screen.getAllByText("A1C >8%").length).toBeGreaterThan(1);
  });
});
