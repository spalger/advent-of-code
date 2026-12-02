import { equal } from 'assert'
import { CountMap } from '../../common/count_map.ts'

type Pos = 'r' | 'o' | 'y' | 'g' | 'b' | 'v'
const order = parse('roygbv')

function parse(input: string) {
  return Array.from(input) as Pos[]
}

function move(from: Pos, to: Pos) {
  if (from === to) {
    return order.length
  }

  const fromI = order.indexOf(from)
  const toI = order.indexOf(to)
  if (toI > fromI) {
    return toI - fromI
  }

  return toI + (order.length - fromI)
}

function run(program: Pos[]) {
  let dist = 0
  let pos: Pos = 'r'
  for (const to of program) {
    dist += move(pos, to)
    pos = to
  }
  return dist
}

function* targetsByDist(from: Pos) {
  const start = order.indexOf(from)
  for (let i = 0, pos = start; i === 0 || pos !== start; i++, pos--) {
    yield order[pos]
    if (pos === 0) {
      pos = order.length
    }
  }
}

function sortThenRun(program: Pos[]) {
  let dist = 0
  let pos: Pos = 'r'
  const counts = CountMap.from(program)

  while (counts.size > 0) {
    for (const target of targetsByDist(pos)) {
      const count = counts.get(target)
      if (count === 0) {
        continue
      }

      dist += move(pos, target)
      if (count > 1) {
        dist += (count - 1) * order.length
      }
      pos = target
      counts.delete(target)
      break
    }
  }

  return dist
}

export function test() {
  equal(run(parse('obbvb')), 16)
  equal(run(parse('roygbv')), 11)
  equal(run(parse('vbgyor')), 30)
  equal(run(parse('vvvvvv')), 35)

  equal(sortThenRun(parse('vrvbvg')), 33)
  equal(sortThenRun(parse('groovyyoyo')), 55)
  equal(sortThenRun(parse('roygbvroygbvroygbv')), 103)
}

export function part1(input: string) {
  console.log('the robot traveled a total distance of', run(parse(input)))
}

export function part2(input: string) {
  console.log('the longest possible travel is', sortThenRun(parse(input)))
}
