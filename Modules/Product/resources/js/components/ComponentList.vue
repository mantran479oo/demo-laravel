<script>
import axios from 'axios'
export default {
    data() {
       return {
           products: []
       }
    },
    mounted() {
        this.fetchProduct()
    },
    methods: {
        async fetchProduct() {
            await axios.get('/api/v1/products')
                .then(response => {this.products = response.data.data;}).catch(error => console.log(error))
        },
        async editProduct() {
            console.log(';asda');
        }
    }
}
</script>
    <template>
        <div v-for="post in products">
            <ul>
                <li class="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-900">
                    {{ post.id }} - {{post.name}}
                </li>
                <button @click="editProduct(post.id)">Edit</button>
            </ul>
        </div>
    </template>
<style scoped>
</style>
