
import { toRaw } from 'vue'

// Replacement for 'deep: true' on objects which contain timeseries.
// Vue 3 subscribes to every single value of every data point, which makes
// each update several times slower than in Vue 2. Vue 2 noticed changes
// of the array itself only, and so does this function.
// (requires Vue >= 3.5: some() subscribes to the array as a whole)
export function track_deep(x, seen = new Set()) {
    if (!x || typeof x !== 'object') return
    let raw = toRaw(x)
    if (raw.__v_skip || Object.isFrozen(raw) || seen.has(raw)) return
    seen.add(raw)
    if (Array.isArray(raw)) {
        x.some(() => true)
        // Data points & coordinates: [t, ...]
        if (Array.isArray(raw[0]) || typeof raw[0] !== 'object') return
        x.forEach(y => track_deep(y, seen))
    } else if (Object.getPrototypeOf(raw) === Object.prototype) {
        for (var k in x) track_deep(x[k], seen)
    }
}

// Replacements for vm.$set / vm.$delete, which were removed in Vue 3.
// Extensions (e.g. tvjs-xp) are calling them on the TradingVue instance

export default {
    methods: {
        $set(obj, key, val) {
            obj[key] = val
            return val
        },
        $delete(obj, key) {
            if (Array.isArray(obj)) {
                obj.splice(key, 1)
            } else {
                delete obj[key]
            }
        }
    }
}
