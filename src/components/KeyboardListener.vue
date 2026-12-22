
<!-- Waits for an event from Keyboard.vue
     and converts it to a Vue.js event -->

<script>

export default {
    name: 'KeyboardListener',
    inheritAttrs: false,
    emits: [
        'register-kb-listener', 'remove-kb-listener',
        'keydown', 'keyup', 'keypress'
    ],
    render() { return [] },
    // Not in created(): $refs (see Chart.register_kb) are set after rendering in Vue 3
    mounted: function () {
        this.$emit('register-kb-listener', {
            id: this.$.uid,
            keydown: this.keydown,
            keyup: this.keyup,
            keypress: this.keypress
        })
    },
    beforeUnmount: function () {
        this.$emit('remove-kb-listener', {
            id: this.$.uid
        })
    },
    methods: {
        keydown (event) {
            this.$emit('keydown', event)
        },
        keyup (event) {
            this.$emit('keyup', event)
        },
        keypress (event) {
            this.$emit('keypress', event)
        },
    }
}

</script>
