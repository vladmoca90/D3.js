import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import SouthAfricaPopulationPieChart from "../PopulationPieChart";

test("synchronizes legend and slice selection with mouse and keyboard controls", async () => {
  const user = userEvent.setup();

  render(<SouthAfricaPopulationPieChart />);

  const chart = screen.getByRole("group", { name: "South Africa population groups, 2026" });
  const slice = within(chart).getByRole("button", { name: /^Indian\/Asian:/ });
  const legend = screen.getByRole("button", { name: /^Indian\/Asian[^:]*2\.7%$/ });

  expect(within(chart).getAllByRole("button")).toHaveLength(4);

  await user.click(legend);

  expect(legend).toHaveAttribute("aria-pressed", "true");
  expect(slice).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText(/Indian\/Asian: 2\.7% of the population, an estimated 1\s723\s056 people\./)).toBeInTheDocument();

  slice.focus();
  await user.keyboard("{Enter}");

  expect(slice).toHaveAttribute("aria-pressed", "false");
  expect(legend).toHaveAttribute("aria-pressed", "false");
  expect(screen.getByText("Select a slice or a category to explore its share.")).toBeInTheDocument();

  await user.keyboard(" ");

  expect(slice).toHaveAttribute("aria-pressed", "true");
  expect(legend).toHaveAttribute("aria-pressed", "true");
});

/*
 * Step by step:
 * 1. Set up simulated user interactions and render the population pie chart.
 * 2. Find the chart, the Indian/Asian slice, and its matching legend button
 *    using their accessible roles and names.
 * 3. Check that the chart contains four interactive slices.
 * 4. Click the Indian/Asian legend button.
 * 5. Check that both the legend button and slice are selected, and that the
 *    details show a 2.7% share and an estimated 1,723,056 people.
 * 6. Focus the selected slice and press Enter to deselect it.
 * 7. Check that both selection states are cleared and the selection prompt returns.
 * 8. Press Space on the focused slice and check that both the slice and its
 *    legend button are selected again.
 */
