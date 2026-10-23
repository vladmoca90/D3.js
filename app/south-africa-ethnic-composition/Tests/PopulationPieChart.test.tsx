import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import PopulationPieChart from "../PopulationPieChart";

test("synchronizes legend and slice selection with mouse and keyboard controls", async () => {
  const user = userEvent.setup();

  render(<PopulationPieChart />);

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
