export type Vertex = string | number
export class Graph<T extends Vertex = Vertex> extends Map<T, Map<T, number>> {

    // This graph supports both direcional and bidirectional edges
    readonly graph = new Map<T, Set<T>>()
    constructor() { super() }

    // Adding to graph
    addToGraph = (vertex: T, edge?: T, biDirectional: boolean = false): this => {
        if (!this.graph.has(vertex)) this.graph.set(vertex, new Set())
        if (edge !== undefined) {
            if (!this.graph.has(edge)) this.graph.set(edge, new Set())
            this.graph.get(vertex)!.add(edge)
            if (biDirectional) this.graph.get(edge)!.add(vertex)
        }
        return this
    }

    // Displays the structure of graph
    structure = (): this => {
        console.log(this.graph)
        return this
    }

    // Check whether a vertex is present or not
    hasVertex = (vertex: T): boolean => { return this.graph.has(vertex) }

    // Check whether an edge is present or not
    hasEdge = (vertex: T, edge: T): boolean => { return this.graph.get(vertex)?.has(edge) ?? false }

    // Returns the vertices of graph
    vertices = (): T[] => { return [...this.graph.keys()] }

    // Returns list of edges of a vertex
    edges = (vertex: T): T[] => { return [...this.graph.get(vertex) ?? []] }

    // Removes a vertex
    removeVertex = (vertex: T): boolean => {
        // Its velues are also get deleted
        if (!this.graph.delete(vertex)) return false
        // Also deleted from any of the set
        for (const edges of this.graph.values()) edges.delete(vertex)
        return true
    }

    // Removes an edge
    removeEdge = (vertex: T, edge: T, bidirectional: boolean = false): boolean => {
        if (!this.graph.get(vertex)?.delete(edge)) return false
        if (bidirectional && !this.graph.get(edge)?.delete(vertex)) return false
        return true
    }

}