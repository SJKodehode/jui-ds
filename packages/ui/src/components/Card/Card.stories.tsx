import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card";
import { Button } from "../Button/Button";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  args: {
    variant: "primary",
    size: "md",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "tertiary"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
  parameters: { layout: "centered" },
};
export default meta;

type Story = StoryObj<typeof Card>;

const DemoContent = () => (
  <>
    <Card.Heading>Account</Card.Heading>
    <Card.Body>
      <p style={{ margin: 0 }}>
        Profile details go here. Use <code>Card.Body</code> for main content.
      </p>
    </Card.Body>
    <Card.Footer>
      <Button variant="outline" size="sm">Cancel</Button>
      <Button variant="solid" size="sm">Save</Button>
    </Card.Footer>
  </>
);

export const Default: Story = {
  render: (args) => (
    <div style={{ maxWidth: 420 }}>
      <Card {...args}>
        <DemoContent />
      </Card>
    </div>
  ),
};

export const Secondary: Story = {
  args: { variant: "secondary" },
  render: (args) => (
    <div style={{ maxWidth: 420 }}>
      <Card {...args}>
        <DemoContent />
      </Card>
    </div>
  ),
};

export const Tertiary: Story = {
  args: { variant: "tertiary" },
  render: (args) => (
    <div style={{ maxWidth: 420 }}>
      <Card {...args}>
        <DemoContent />
      </Card>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 520 }}>
      <Card {...args} size="sm">
        <DemoContent />
      </Card>
      <Card {...args} size="md">
        <DemoContent />
      </Card>
      <Card {...args} size="lg">
        <DemoContent />
      </Card>
    </div>
  ),
};

export const AllVariantsGrid: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
      {(["primary", "secondary", "tertiary"] as const).map((v) => (
        <div key={v} style={{ maxWidth: 380 }}>
          <Card {...args} variant={v}>
            <Card.Heading style={{ textTransform: "capitalize" }}>{v} card</Card.Heading>
            <Card.Body>Body content</Card.Body>
            <Card.Footer>
              <Button variant="outline" size="sm">Cancel</Button>
              <Button variant="solid" size="sm">Save</Button>
            </Card.Footer>
          </Card>
        </div>
      ))}
    </div>
  ),
};

export const AsChildLink: Story = {
  render: (args) => (
    <div style={{ maxWidth: 420 }}>
      <Card {...args} asChild>
        <a href="#details">
          <Card.Body>
            Clickable Card via <code>asChild</code> (renders as &lt;a&gt;)
          </Card.Body>
        </a>
      </Card>
    </div>
  ),
};

export const CustomContent: Story = {
  render: (args) => (
    <div style={{ maxWidth: 420 }}>
      <Card {...args}>
        <Card.Heading>
          <span role="img" aria-label="sparkles">✨</span> Custom header
        </Card.Heading>
        <Card.Body>
          <img
            src="https://picsum.photos/seed/card/600/240"
            alt="demo"
            style={{ width: "100%", borderRadius: 8, display: "block", marginBottom: 12 }}
          />
          <p style={{ margin: 0 }}>Cards can contain media, lists, forms—whatever you need.</p>
        </Card.Body>
        <Card.Footer>
          <Button variant="ghost" size="sm">Learn more</Button>
          <Button variant="solid" size="sm">Primary</Button>
        </Card.Footer>
      </Card>
    </div>
  ),
};
