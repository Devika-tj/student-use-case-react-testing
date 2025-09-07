

import userEvent from "@testing-library/user-event";
import Name from "../src/components/Name";
import { render, screen } from "@testing-library/react";

// test('displays typed name with greeting',async()=>{

//     render(<Name/>)
//     const input=screen.getByPlaceholderText("name")
//     await userEvent.type(input,"remya")
//     expect(screen.getByText("Hello..remya")).toBeInTheDocument()
// })

test('checking the interaction of button',async()=>{
render(<Name/>)
const labelElement=screen.getByLabelText("Name")
expect(labelElement).toBeInTheDocument();

const placeholder=screen.getByPlaceholderText("name")
expect(placeholder).toBeInTheDocument();
})

// test('renders submit button',()=>{
//     render(<Name/>);
//     const buttonElement=screen.getByRole("button",{name:/submit/i});//dont bother the uppercase or lowercase in submit
//     expect(buttonElement).toBeInTheDocument();
// })

//2nd test case
test("displays greeting only after clicking the button", async () => {
  // Arrange
  render(<Name/>);
  const input = screen.getByPlaceholderText("name");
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

