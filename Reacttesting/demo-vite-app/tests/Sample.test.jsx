
import { render, screen } from "@testing-library/react";
import '@testing-library/user-event'
import Sample from "../src/components/Sample";
import userEvent from "@testing-library/user-event";
import { describe } from "vitest";
describe('Test suite for sample component',()=>{


it("renders Name Label and input with placeholder",()=>{
    render(<Sample/>)
    expect(screen.getByLabelText("Name:")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("Type your name")).toBeInTheDocument()
})
it('renders submit button',()=>{
    render(<Sample/>);
    const buttonElement=screen.getByRole("button",{name:/click me/i});//dont bother the uppercase or lowercase in submit
    expect(buttonElement).toBeInTheDocument();
})
it("displays greeting only after clicking the button", async () => {
  // Arrange
  render(<Sample/>);
  const input = screen.getByPlaceholderText("Type your name");
  const button = screen.getByRole("button", { name: /click me/i });

  // Action: typing into input field
  await userEvent.type(input, "Remya");

  // Assert: before clicking, greeting should not show
  expect(screen.queryByText("Remya")).not.toBeInTheDocument();

  // Action: clicking the button
  await userEvent.click(button);

  // Assert: after clicking, greeting should show
  expect(screen.getByText("Remya")).toBeInTheDocument();
});
})
