app.component('product-display', {
    props: {
        premium: Boolean
    },

    template:
    /*html*/`
    <div class="product-display">
        <div class="product-container">

            <div class="product-image">
                <img :src="image">
            </div>

            <div class="product-info">
                <h1>{{ title }}</h1>

                <p v-if="inStock">In Stock</p>
                <p v-else>Out of Stock</p>

                <p>Shipping: {{ shipping }}</p>

                <ul>
                    <li v-for="detail in details" :key="detail">{{ detail }}</li>
                </ul>

                <div 
                    class="color-circle"
                    v-for="(variant, index) in variants"
                    :key="variant.id"
                    @mouseover="updateVariant(index)"
                    :style="{ backgroundColor: variant.color }">
                </div>

                <button 
                    class="button"
                    :class="{ disabledButton: !inStock }"
                    :disabled="!inStock"
                    @click="addToCart">
                    Add to Cart
                </button>
            </div>

        </div>

        <!-- Reviews Section -->
        <div class="review-container" v-if="reviews.length">
            <h3>Reviews:</h3>
            <ul>
                <li v-for="review in reviews">
                    <p>{{ review.name }} rated this {{ review.rating }} stars</p>
                    <p>{{ review.review }}</p>
                </li>
            </ul>
        </div>

        <!-- Review Form -->
        <review-form @review-submitted="addReview"></review-form>

    </div>
    `,

    data() {
        return {
            product: 'Socks',
            brand: 'Vue Mastery',
            selectedVariant: 0,

            details: ['50% cotton', '30% wool', '20% polyester'],

            variants: [
                { id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 10 },
                { id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 0 }
            ],

            reviews: [] // ⭐ new
        }
    },

    computed: {
        title() {
            return this.brand + ' ' + this.product
        },
        image() {
            return this.variants[this.selectedVariant].image
        },
        inStock() {
            return this.variants[this.selectedVariant].quantity > 0
        },
        shipping() {
            return this.premium ? 'Free' : '2.99'
        }
    },

    methods: {
        updateVariant(index) {
            this.selectedVariant = index
        },
        addToCart() {
            this.$emit('add-to-cart')
        },
        addReview(review) {
            this.reviews.push(review)
        }
    }
})
