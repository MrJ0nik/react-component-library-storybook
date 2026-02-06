import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Toast } from "./Toast";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Interactive: Story = {
  render: (args) => {
    const [show, setShow] = useState(false);
    return (
      <div>
        <button onClick={() => setShow(true)}>Show Toast</button>
        <Toast {...args} isVisible={show} onClose={() => setShow(false)} />
      </div>
    );
  },
  args: {
    message: "Action completed successfully!",
    type: "success",
    duration: 3000,
  },
};

export const ErrorToast: Story = {
  args: {
    isVisible: true,
    message: "Something went wrong.",
    type: "error",
    duration: 0, // Keep open for demo
  },
};
