<template>
    <div>
        <h2>Chi tiết sản phẩm ID:</h2>
    </div>
    <div id="app">
        <button :id="id" @click="increment">Count is: {{ count }}</button>
    </div>
    <p>{{toggle}}</p>
    <input v-model.number="age" />
    <input
        type="checkbox"
        v-model="toggle"
        true-value="yes"
        false-value="no" />
    <ComponentB/>
</template>

<script>
import { ref, watch } from 'vue'
import ComponentB from '../components/ComponentB.vue';

export default {
    components: { ComponentB },
    data() {
        return {
            count: 0,
            id: 'adasd',
            toggle : ref('no')
        }
    },
    methods: {
        increment() {

        },

    },

    mounted() {
        console.log(`The initial count is ${this.count}.`)
    }
}
</script>
