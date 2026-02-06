import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Sidebar } from "./Sidebar";

const meta: Meta<typeof Sidebar> = {
  title: "Components/Sidebar",
  component: Sidebar,
};

export default meta;

const mockItems = [
  { id: "1", label: "Dashboard" },
  {
    id: "2",
    label: "Settings",
    children: [
      { id: "2-1", label: "Profile" },
      { id: "2-2", label: "Security" },
    ],
  },
  {
    id: "3",
    label: "Projects",
    children: [
      {
        id: "3-1",
        label: "Frontend",
        children: [{ id: "3-1-1", label: "React Library" }],
      },
      { id: "3-2", label: "Backend" },
    ],
  },
];

export const Interactive: StoryObj<typeof Sidebar> = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <button onClick={() => setOpen(true)}>Open Sidebar</button>
        <Sidebar
          isOpen={open}
          onClose={() => setOpen(false)}
          items={mockItems}
        />
      </div>
    );
  },
};
