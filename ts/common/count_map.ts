import { getSum } from './number.ts'

/**
 * Wrapper around map which makes it more useful for counting things. Rather than
 * a set() method it has an add() function which adds some amount to the specified
 * key, initializing that key if it doesn't exist. get() also returns the current
 * value or 0 rather than undefined
 */
export class CountMap<T> {
  static from<T>(list: Iterable<T>, getCount?: (item: T) => number) {
    const map = new CountMap<T>()
    for (const item of list) {
      map.add(item, getCount ? getCount(item) : 1)
    }
    return map
  }

  public map: Map<T, number>
  constructor(initial: [T, number][] = []) {
    this.map = new Map(initial)
  }

  /**
   * Clear out the counts in the CountMap and return the previous values, useful
   * for iterating over the values and defining the values for the next phase
   */
  flush() {
    const queue = this.map
    this.map = new Map()
    return queue
  }

  /**
   * Increment the value for some key by `count`, if the key doesn't exist
   * it's value becomes `count`
   */
  add(key: T, incr: number) {
    const count = this.get(key) + incr
    if (count === 0) {
      this.map.delete(key)
    } else {
      this.map.set(key, count)
    }
  }

  /**
   * Returns the current value for a key, or 0 if the key isn't defined
   */
  get(key: T): number {
    return this.map.get(key) ?? 0
  }

  /**
   * Clears the value for some key, equivalent of setting the count for the key to 0
   */
  delete(key: T) {
    this.map.delete(key)
  }

  /**
   * The number of non-zero keys in the map
   */
  get size() {
    return this.map.size
  }

  /**
   * Get the sum of the values in the CountMap
   */
  sum() {
    return getSum(Array.from(this.map.values()))
  }

  /**
   * Support iterating over the maps keys and values just like a normal map, note that any key with the value of zero has no entry
   */
  [Symbol.iterator]() {
    return this.map[Symbol.iterator]()
  }
}
