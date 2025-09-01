"use client";

import { Button, Card, Flex } from "@you/ui";

export default function Page() {
  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ marginTop: 0 }}>UI Library Playground</h1>

      <Flex gap="sm" align="center">
        <Button variant="solid">Solid</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
      </Flex>

      <div style={{ marginTop: 24, maxWidth: 1200 }}>
        <Flex gap={"md"} align="center" direction="column">

        <Card>
          <Card.Heading>Account</Card.Heading>
          <Card.Body>
            <p style={{ margin: 0 }}>This renders your Card components in a real app.</p>
          </Card.Body>
          <Card.Footer>
            <Button size="sm" variant="outline">Cancel</Button>
            <Button size="sm" variant="solid">Save</Button>
          </Card.Footer>
        </Card>
        <Card>
          <Card.Heading>Account</Card.Heading>
          <Card.Body>
            <p style={{ margin: 0 }}>This renders your Card components in a real app.</p>
          </Card.Body>
          <Card.Footer>
            <Button size="sm" variant="outline">Cancel</Button>
            <Button size="sm" variant="solid">Save</Button>
          </Card.Footer>
        </Card>
        </Flex>
      </div>
    </main>
  );
}
