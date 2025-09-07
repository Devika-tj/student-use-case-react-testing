import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom"
import Sample from "../src/components/Sample";



test("text and placeholder testing",()=>{
    render(<Sample/>)

const labelElement=screen.getByText("Name:")
expect(labelElement).toBeInTheDocument();

const placeholder=screen.getByPlaceholderText("name")
expect(placeholder).toBeInTheDocument();
})

test('renders submit button',()=>{
    render(<Sample/>);
    const buttonElement=screen.getByRole("button",{name:/submit/i});//dont bother the uppercase or lowercase in submit
    expect(buttonElement).toBeInTheDocument();
})




