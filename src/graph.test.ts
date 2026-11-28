import { describe, it, expect, beforeEach } from 'vitest'
import { Graph } from './graph'

// beforeEach gives every test a fresh graph — tests never affect each other
let g: Graph<string>
let gNum: Graph<number>

beforeEach(() => {
    g = new Graph<string>()
    gNum = new Graph<number>()
})

// ─── addToGraph ───────────────────────────────────────────────────────────────

describe('addToGraph', () => {

    it('should add an isolated vertex (no edge)', () => {
        g.addToGraph('A')
        expect(g.hasVertex('A')).toBe(true)
    })

    it('should auto-create both vertex and edge nodes', () => {
        g.addToGraph('A', 'B')
        expect(g.hasVertex('A')).toBe(true)
        expect(g.hasVertex('B')).toBe(true)
    })

    it('should add a directed edge from vertex → edge', () => {
        g.addToGraph('A', 'B')
        expect(g.hasEdge('A', 'B')).toBe(true)
        expect(g.hasEdge('B', 'A')).toBe(false) // one-way only
    })

    it('should add bidirectional edges when flag is true', () => {
        g.addToGraph('A', 'B', true)
        expect(g.hasEdge('A', 'B')).toBe(true)
        expect(g.hasEdge('B', 'A')).toBe(true)
    })

    it('should not add duplicate edges', () => {
        g.addToGraph('A', 'B')
        g.addToGraph('A', 'B') // same edge again
        expect(g.edges('A').length).toBe(1)
    })

    it('should support number type vertices', () => {
        gNum.addToGraph(0, 1) // 0 is a valid vertex — falsy edge case
        expect(gNum.hasVertex(0)).toBe(true)
        expect(gNum.hasEdge(0, 1)).toBe(true)
    })

    it('should return this for chaining', () => {
        const result = g.addToGraph('A', 'B').addToGraph('B', 'C')
        expect(result).toBe(g) // same object reference
        expect(g.hasEdge('A', 'B')).toBe(true)
        expect(g.hasEdge('B', 'C')).toBe(true)
    })

    it('two instances should be independent (no shared state)', () => {
        const g1 = new Graph<string>()
        const g2 = new Graph<string>()
        g1.addToGraph('A', 'B')
        expect(g2.hasVertex('A')).toBe(false) // g2 is untouched
    })

})

// ─── hasVertex ────────────────────────────────────────────────────────────────

describe('hasVertex', () => {

    it('should return true for an existing vertex', () => {
        g.addToGraph('X')
        expect(g.hasVertex('X')).toBe(true)
    })

    it('should return false for a missing vertex', () => {
        expect(g.hasVertex('Z')).toBe(false)
    })

})

// ─── hasEdge ──────────────────────────────────────────────────────────────────

describe('hasEdge', () => {

    it('should return true when edge exists', () => {
        g.addToGraph('A', 'B')
        expect(g.hasEdge('A', 'B')).toBe(true)
    })

    it('should return false when edge does not exist', () => {
        g.addToGraph('A', 'B')
        expect(g.hasEdge('B', 'A')).toBe(false)
    })

    it('should return false when vertex does not exist at all', () => {
        expect(g.hasEdge('X', 'Y')).toBe(false)
    })

})

// ─── vertices ─────────────────────────────────────────────────────────────────

describe('vertices', () => {

    it('should return all vertex keys', () => {
        g.addToGraph('A', 'B')
        g.addToGraph('C')
        expect(g.vertices()).toEqual(expect.arrayContaining(['A', 'B', 'C']))
        expect(g.vertices().length).toBe(3)
    })

    it('should return empty array for empty graph', () => {
        expect(g.vertices()).toEqual([])
    })

})

// ─── edges ────────────────────────────────────────────────────────────────────

describe('edges', () => {

    it('should return all neighbors of a vertex', () => {
        g.addToGraph('A', 'B')
        g.addToGraph('A', 'C')
        expect(g.edges('A')).toEqual(expect.arrayContaining(['B', 'C']))
    })

    it('should return empty array for vertex with no edges', () => {
        g.addToGraph('A')
        expect(g.edges('A')).toEqual([])
    })

    it('should return empty array for non-existent vertex', () => {
        expect(g.edges('Z')).toEqual([])
    })

})

// ─── removeVertex ─────────────────────────────────────────────────────────────

describe('removeVertex', () => {

    it('should remove the vertex and return true', () => {
        g.addToGraph('A')
        expect(g.removeVertex('A')).toBe(true)
        expect(g.hasVertex('A')).toBe(false)
    })

    it('should also remove the vertex from all other edges sets', () => {
        g.addToGraph('A', 'B', true) // A↔B bidirectional
        g.removeVertex('A')
        // 'A' should be gone from B's neighbors too
        expect(g.edges('B')).not.toContain('A')
    })

    it('should return false for a non-existent vertex', () => {
        expect(g.removeVertex('Z')).toBe(false)
    })

})

// ─── removeEdge ───────────────────────────────────────────────────────────────

describe('removeEdge', () => {

    it('should remove a directed edge and return true', () => {
        g.addToGraph('A', 'B')
        expect(g.removeEdge('A', 'B')).toBe(true)
        expect(g.hasEdge('A', 'B')).toBe(false)
    })

    it('should NOT remove the reverse edge when not bidirectional', () => {
        g.addToGraph('A', 'B', true)
        g.removeEdge('A', 'B') // remove only A→B
        expect(g.hasEdge('B', 'A')).toBe(true) // B→A still exists
    })

    it('should remove both edges when bidirectional flag is true', () => {
        g.addToGraph('A', 'B', true)
        g.removeEdge('A', 'B', true)
        expect(g.hasEdge('A', 'B')).toBe(false)
        expect(g.hasEdge('B', 'A')).toBe(false)
    })

    it('should return false when edge does not exist', () => {
        g.addToGraph('A')
        expect(g.removeEdge('A', 'Z')).toBe(false)
    })

})

