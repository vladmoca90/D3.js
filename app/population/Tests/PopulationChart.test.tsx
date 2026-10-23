import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import PopulationChart from "../PopulationChart";

test("selects a decade and resets selection when switching to census totals", async () => {
  const user = userEvent.setup();

  render(<PopulationChart />);

  const chart = screen.getByRole("region", { name: /Population bar chart/ });

  expect(within(chart).getAllByRole("button")).toHaveLength(7);

  const decade = within(chart).getByRole("button", {
    name: "1950–1960: 27,997,377 people added",
  });

  await user.click(decade);

  expect(decade).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText("1950–1960: 27,997,377 people added (+18.5%).")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Total population" }));

  expect(screen.getByRole("heading", { name: "Population at each census" })).toBeInTheDocument();
  expect(within(chart).getAllByRole("button")).toHaveLength(8);
  expect(within(chart).queryByRole("button", { pressed: true })).not.toBeInTheDocument();
  expect(screen.getByText("Select a bar for the exact count. M = million people.")).toBeInTheDocument();

  await user.click(within(chart).getByRole("button", { name: "2020: 331,449,281 residents" }));

  expect(screen.getByText("2020: 331,449,281 residents.")).toBeInTheDocument();
});
