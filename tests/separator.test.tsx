import { render, screen } from "@testing-library/react"
import { Separator } from "@/registry/threadcn/ui/separator"

test("is a horizontal separator by default", () => {
  render(<Separator />)
  const line = screen.getByRole("separator")
  expect(line).toHaveAttribute("data-slot", "separator")
  expect(line).toHaveAttribute("data-orientation", "horizontal")
  expect(line).toHaveClass("tx-separator")
})

test("can stand vertical", () => {
  render(<Separator orientation="vertical" />)
  expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical")
})

// aria-orientation is only allowed on a real separator. A decorative one (role="none") must drop it, or the ARIA is invalid.
test("a decorative separator has no aria-orientation", () => {
  const { container } = render(<Separator role="none" orientation="vertical" />)
  const line = container.querySelector("[data-slot=separator]")!
  expect(line).toHaveAttribute("role", "none")
  expect(line).not.toHaveAttribute("aria-orientation")
  expect(line).toHaveAttribute("data-orientation", "vertical")
})
