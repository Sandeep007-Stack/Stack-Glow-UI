import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: "Get Started",
    variant: "primary"
  }
};

export const Secondary: Story = {
  args: {
    children: "View Docs",
    variant: "secondary"
  }
};

