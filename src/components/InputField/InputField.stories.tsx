import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["filled", "outlined", "ghost"],
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
    type: {
      control: { type: "select" },
      options: ["text", "password"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your name",
    helperText: "This is a helper text",
    variant: "outlined",
    size: "md",
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    invalid: true,
    errorMessage: "Invalid email address",
    variant: "outlined",
    size: "md",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    placeholder: "Can't type here",
    disabled: true,
    variant: "outlined",
    size: "md",
  },
};

export const Loading: Story = {
  args: {
    label: "Search",
    placeholder: "Loading state",
    loading: true,
    variant: "outlined",
    size: "md",
  },
};

export const PasswordField: Story = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
    variant: "outlined",
    size: "md",
  },
};

export const ClearableField: Story = {
  args: {
    label: "Search",
    placeholder: "Type something...",
    clearable: true,
    variant: "outlined",
    size: "md",
  },
};

export const Variants: Story = {
  render: () => (
    <div className="space-y-4">
      <InputField label="Filled" placeholder="Filled input" variant="filled" />
      <InputField label="Outlined" placeholder="Outlined input" variant="outlined" />
      <InputField label="Ghost" placeholder="Ghost input" variant="ghost" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <InputField label="Small" placeholder="Small input" size="sm" />
      <InputField label="Medium" placeholder="Medium input" size="md" />
      <InputField label="Large" placeholder="Large input" size="lg" />
    </div>
  ),
};
