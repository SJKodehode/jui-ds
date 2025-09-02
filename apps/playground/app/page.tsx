"use client";

import { Button, Card, Flex, Grid } from "@you/ui";
import Link from "next/link";

export default function Page() {
  return (
    <main style={{ padding: 24 }}>
      <Flex align="center" gap={"md"} justify="center" direction="column">
        <Card size="lg">
          <Card.Heading>UI Library Playground</Card.Heading>
        </Card>

        <Flex gap="sm" align="center" justify="center">
          <Button variant="solid" size="md">
            Solid
          </Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </Flex>
      </Flex>

      <div style={{ marginTop: 24 }}>
        <Flex wrap gap={"md"} align="center" direction="row" justify="center">
          <Card variant="primary">
            <Card.Heading>Account</Card.Heading>
            <Card.Body>
              <p style={{ margin: 0 }}>
                This renders your Card components in a real app.
              </p>
            </Card.Body>
            <Card.Footer>
              <Button size="sm" variant="outline">
                Cancel
              </Button>
              <Button size="sm" variant="solid">
                Save
              </Button>
            </Card.Footer>
          </Card>
          <Card variant="secondary">
            <Card.Heading>Account</Card.Heading>
            <Card.Body>
              <p style={{ margin: 0 }}>
                This renders your Card components in a real app.
              </p>
            </Card.Body>
            <Card.Footer>
              <Button size="sm" variant="outline">
                Cancel
              </Button>
              <Button size="sm" variant="solid">
                Save
              </Button>
            </Card.Footer>
          </Card>
          <Card variant="tertiary">
            <Card.Heading>Account</Card.Heading>
            <Card.Body>
              <p style={{ margin: 0 }}>
                This renders your Card components in a real app.
              </p>
            </Card.Body>
            <Card.Footer>
              <Button size="sm" variant="outline">
                Cancel
              </Button>
              <Button size="sm" variant="solid">
                Save
              </Button>
            </Card.Footer>
          </Card>
        </Flex>
      </div>
      <Flex direction="column" justify="center" align="center">
        <div style={{maxWidth: 1440, marginTop: 24 }}>

        <Grid
          cols={1}
          sm={2}
          md={3}
          lg={4}
          gap="lg"
          rowGap={"lg"}
          justify="center"
          align="center"
          minCol={360}
          >
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <Card.Heading>Item {i + 1}</Card.Heading>
              <Card.Body> Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus eos earum ab tenetur quia beatae est eligendi, nam, hic quisquam corporis veritatis deleniti atque modi ea minus iure placeat vero reprehenderit nisi perspiciatis? Laudantium unde in maxime animi, corrupti sequi voluptas voluptatum excepturi libero illo quasi voluptate a!</Card.Body>
              <Card.Footer>
                <Button size="sm">Action</Button>
              </Card.Footer>
            </Card>
          ))}
        </Grid>
          </div>
      </Flex>
    </main>
  );
}
