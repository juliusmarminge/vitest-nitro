import * as React from "react";
import { render } from "vitest-browser-react";

import { App } from "./index";
import { expect, it } from "vitest";

it("should render the app", async () => {
  const { getByText } = await render(<App />);
  await expect.element(getByText("App")).toBeInTheDocument();
});