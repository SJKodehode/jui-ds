import type { Meta, StoryObj } from "@storybook/react-vite";
import { Flex } from "./Flex";
import { Card } from "../Card/index";
import { Button } from "../Button/index";

const meta: Meta<typeof Flex> = {
  title: "Layout/Flex",
  component: Flex,
  args: {
    direction: "row",
    justify: "start",
    align: "stretch",
    wrap: false,
    gap: "md",
    pad: "none",
    fullWidth: false,
  },
  argTypes: {
    direction: { control: "inline-radio", options: ["row", "column"] },
    justify: { control: "select", options: ["start","center","end","between","around","evenly"] },
    align: { control: "select", options: ["start","center","end","stretch","baseline"] },
    gap: { control: "select", options: ["0","xs","sm","md","lg","xl"] },
    pad: { control: "inline-radio", options: ["none","sm","md","lg"] },
  },
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof Flex>;

const Box = ({ label }: { label: string }) => (
  <div style={{
    background: "var(--color-muted)",
    border: "1px solid var(--color-border)",
    borderRadius: "var(--radius)",
    padding: "0.75rem",
    minWidth: 80,
    textAlign: "center"
  }}>{label}</div>
);

export const Row: Story = {
  args: {
    direction: "column"
  },

  render: (args) => (
    <Flex {...args}>
      <Box label="One" /><Box label="Two" /><Box label="Three" />
    </Flex>
  )
};

export const Column: Story = {
  args: { direction: "column" },
  render: (args) => (
    <Flex {...args}>
      <Box label="A" /><Box label="B" /><Box label="C" />
    </Flex>
  ),
};

export const WithCards: Story = {
  args: { gap: "lg", justify: "between", wrap: true, fullWidth: true },
  render: (args) => (
    <Flex {...args}>
      {[1,2,3].map(i => (
        <Card key={i} style={{ width: 260 }}>
          <Card.Heading>Card {i}</Card.Heading>
          <Card.Body>Some content</Card.Body>
          <Card.Footer><Button size="sm">Action</Button></Card.Footer>
        </Card>
      ))}
    </Flex>
  ),
};

export const AsSection: Story = {
  render: (args) => (
    <Flex asChild {...args} pad="lg" justify="between" fullWidth>
      <section>
        <strong>Flex section</strong>
        <Button variant="solid" size="sm">CTA</Button>
      </section>
    </Flex>
  ),
};
