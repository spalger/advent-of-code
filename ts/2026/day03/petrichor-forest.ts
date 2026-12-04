import { equal } from 'assert'
import { PointMap } from '../../common/point_map.ts'
import { dedent } from '../../common/string.ts'
import { p, type Point } from '../../common/point.ts'

type Ent = '.' | '#'

function parse(grid: string) {
  return new Set(
    Array.from(
      PointMap.fromString<Ent>(grid, (ent) => (ent === '.' ? '.' : '#')),
    ).flatMap(([point, ent]) => (ent === '#' ? point : [])),
  )
}

function isSquare(points: Set<Point>, topLeft: Point, size: Point) {
  const topRight = topLeft.add(size)
  return (
    points.has(topLeft) &&
    points.has(topRight) &&
    points.has(topRight.add(p(size.y, -size.x))) &&
    points.has(topLeft.add(p(size.y, -size.x)))
  )
}

function countSquares(
  points: Set<Point>,
  isCandidate: (a: Point, b: Point) => boolean,
) {
  let count = 0
  for (const point of points) {
    for (const candidate of Array.from(points).filter((b) =>
      isCandidate(point, b),
    )) {
      if (isSquare(points, point, candidate.sub(point))) {
        count++
      }
    }
  }
  return count
}

function countAlignedSquares(points: Set<Point>) {
  return countSquares(points, (a, b) => b.y === a.y && b.x > a.x)
}

function countAllSquares(points: Set<Point>) {
  return countSquares(points, (a, b) => b.x > a.x && b.y >= a.y)
}

export function test() {
  ;[
    dedent`
      #...#
      .....
      .....
      .....
      #...#
    `,
    dedent`
      .#...
      ....#
      .....
      #....
      ...#.
    `,
    dedent`
      ..#..
      .....
      #...#
      .....
      ..#..
    `,
    dedent`
      ....#..
      .......
      #......
      .......
      ......#
      .......
      ..#....
    `,
  ].forEach((grid) => {
    try {
      equal(countAllSquares(parse(grid)), 1)
    } catch {
      throw new Error(`expected ${grid} to have 1 square`)
    }
  })
  ;[
    dedent`
      .....
      .....
      .##..
      .##..
      .....
    `,
    dedent`
      .#..#
      .....
      .....
      .#..#
      .....
    `,
    dedent`
      .....
      .....
      .##..
      .##..
      .....
    `,
    dedent`
      #.###
      .##.#
      ##.##
      .#.#.
      .##.#
    `,
  ].forEach((grid) => {
    try {
      equal(countAlignedSquares(parse(grid)), 1)
    } catch {
      throw new Error(`expected ${grid} to have 1 square`)
    }
  })
  ;[
    dedent`
      #..#
      .##.
      .##.
      #..#
    `,
    dedent`
      #...#
      .....
      ..#.#
      .....
      #.#.#
    `,
    dedent`
      #...#..
      .......
      ..#...#
      .......
      #...#..
      .......
      ..#...#
    `,
    dedent`
      .##..
      .##.#
      .....
      #.##.
      ..##.
    `,
  ].forEach((grid) => {
    equal(countAlignedSquares(parse(grid)), 2)
  })
  equal(
    countAlignedSquares(
      parse(dedent`
        #.#.#
        .....
        #.#.#
        .....
        #.#.#
      `),
    ),
    5,
  )
  equal(
    countAlignedSquares(
      parse(dedent`
        #####
        #####
        #####
        #####
        #####
      `),
    ),
    30,
  )
}

export function part1(input: string) {
  console.log(
    'the map has a total of',
    countAlignedSquares(parse(input)),
    'aligned squares',
  )
}

export function part2(input: string) {
  console.log(
    'the map has a total of',
    countAllSquares(parse(input)),
    'squares',
  )
}
