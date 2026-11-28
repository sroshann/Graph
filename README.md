# roshan-create-graph

A lightweight, type-safe **Graph data structure** for TypeScript and JavaScript — supporting directed and bidirectional edges with a fluent chaining API.

## Installation

```bash
npm install roshan-create-graph
```

## Usage

```ts
import { Graph } from 'roshan-create-graph'

// Create a graph (string vertices)
const g = new Graph<string>()

g.addToGraph('A', 'B')           // directed edge A → B
g.addToGraph('B', 'C', true)     // bidirectional edge B ↔ C

// Method chaining
const cities = new Graph<string>()
  .addToGraph('Mumbai', 'Delhi')
  .addToGraph('Delhi', 'Chennai', true)
  .addToGraph('Chennai')

// Works with numbers too
const g2 = new Graph<number>()
  .addToGraph(1, 2)
  .addToGraph(2, 3, true)
```

## API

### `addToGraph(vertex, edge?, biDirectional?)`
Adds a vertex and optionally an edge. If `biDirectional` is `true`, the reverse edge is also added.

```ts
g.addToGraph('A')              // isolated vertex
g.addToGraph('A', 'B')         // directed: A → B
g.addToGraph('A', 'B', true)   // bidirectional: A ↔ B
```

### `hasVertex(vertex)`
Returns `true` if the vertex exists in the graph.

```ts
g.hasVertex('A')   // true or false
```

### `hasEdge(vertex, edge)`
Returns `true` if a directed edge from `vertex` to `edge` exists.

```ts
g.hasEdge('A', 'B')   // true or false
```

### `vertices()`
Returns an array of all vertices in the graph.

```ts
g.vertices()   // ['A', 'B', 'C']
```

### `edges(vertex)`
Returns an array of all neighbors (edges) of a given vertex.

```ts
g.edges('A')   // ['B', 'C']
```

### `removeVertex(vertex)`
Removes a vertex and all edges pointing to it. Returns `true` on success, `false` if vertex not found.

```ts
g.removeVertex('A')   // true
```

### `removeEdge(vertex, edge, biDirectional?)`
Removes an edge. If `biDirectional` is `true`, removes the reverse edge too. Returns `true` on success.

```ts
g.removeEdge('A', 'B')         // removes A → B only
g.removeEdge('A', 'B', true)   // removes A → B and B → A
```

### `structure()`
Logs the full graph structure to the console. Chainable.

```ts
g.structure()
```

## TypeScript Support

Full TypeScript support with generics. The `Vertex` type constraint ensures only `string` or `number` values are used as vertices.

```ts
import { Graph, Vertex } from 'roshan-create-graph'

const g = new Graph<string>()   // string vertices only
const h = new Graph<number>()   // number vertices only
const i = new Graph()           // defaults to string | number
```

## License

ISC © Shamil Roshan N

