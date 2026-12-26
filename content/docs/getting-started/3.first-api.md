# Your First API

This is a walkthrough to your first Ichika API and what `bun create ichika my-app` generates. Four files, one working resource.

## 1- Scaffolding an Ichika Project (Recommended):

Using the `bun create ichika my-app` command, you will get a scaffolded project, ready to go.

The scaffold gives you four source files:

- The `index.ts` file instantiates an Ichika class.

```ts
import { Ichika } from "ichika";
import { puppetKey } from "./keys/puppet.key.ts";

new Ichika(3000).unlock(new puppetKey()).listen();
```

Now we have a running server on port 3000.

**Note:** Ichika constructor accepts no arguments and default port is port 3000.

- The `puppetKey` is a class that extends `IchikaKey`, holding the routes and controllers in one place.

```ts
import { IchikaKey, IchikaContext, IchikaException } from "ichika";

export class puppetKey extends IchikaKey {
  constructor() {
    // The endpoint
    super("/puppets");
  }

  protected register(): void {
    // The route, controller and http method
    this.routes("get", "/", this.getPuppets);
  }

    // Defining the controller
  private getPuppets(c: IchikaContext): Response {
    return c.response.json({msg: "Hello Ichika!"});
  }

    private createPuppet(c: IchikaContext): Response {
    const body: Puppet = c.valid<Puppet>();

    if (puppets.find((p) => p.id === body.id)) {
      return new IchikaException(400, "Puppet id already exists!").toResponse();
    }

    puppets.push(body);
    return c.response.json(puppets, 201);
  }

}
```

- The `puppetValidator` is what validates incoming data from outside, it has a ValditionSchema shape that it has to follow.

```ts
import { IchikaValidator } from "ichika";
import type { ValidationSchema } from "ichika";

export class puppetValidator extends IchikaValidator {
  override rules(): ValidationSchema {
    return {
      id: { type: "number", required: true, immutable: true },
      name: { type: "string", required: true, min: 3, max: 50 },
      color: { type: "string", required: true, min: 3, max: 50 },
      species: { type: "string", required: true, min: 3, max: 50 },
      catchphrase: { type: "string", required: true, min: 8, max: 100 },
    };
  }
}
```

- The `types/puppet.ts` is a simple TypeScript type.

```ts
export type Puppet = {
  id: number;
  name: string;
  color: string;
  species: string;
  catchphrase: string;
};
```