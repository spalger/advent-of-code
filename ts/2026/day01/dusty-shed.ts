import { equal } from 'assert'
import { dedent, toLines } from '../../common/string.ts'
import { toInt } from '../../common/number.ts'
import { getProduct } from '../../common/number.ts'
import { CountMap } from '../../common/count_map.ts'

function parse(input: string) {
  return toLines(input).map(toInt)
}

function sortByCount(nums: number[]) {
  return Array.from(CountMap.from(nums))
    .sort((a, b) => a[1] - b[1])
    .map((a) => a[0])
}

function findProductOfMostCommonIds(ids: number[]) {
  return getProduct(sortByCount(ids).reverse().slice(0, 3))
}

function findProductOfLeastCommonIds(ids: number[]) {
  return getProduct(sortByCount(ids).slice(0, 3))
}

export function test() {
  const ids = parse(dedent`
    57
    57
    55
    57
    76
    78
    57
    45
    43
    78
    43
    76
    43
    78
    57
    45
    57
    76
    43
    43
    76
  `)

  const most = findProductOfMostCommonIds(ids)
  equal(most, 186276)

  const least = findProductOfLeastCommonIds(ids)
  equal(least, 193050)
}

export function part1(input: string) {
  const product = findProductOfMostCommonIds(parse(input))
  console.log('the product of the 3 most common ids is', product)
}

export function part2(input: string) {
  const product = findProductOfLeastCommonIds(parse(input))
  console.log('the product of the 3 least common ids is', product)
}
