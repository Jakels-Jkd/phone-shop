import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
       const products = [
        {
            name: 'Iphone 16 pro max',
            price:  159999,
            description: 'The best phone',
            long_description: 'The best phone with the best features ever. You will love it so much that you will never want to use any other phone again. It has a great camera, a long lasting battery, and a beautiful design.',
            image: 'public/images/amanz-uumtSKNTjss-unsplash.jpg',
            brand: 'Apple',
            quantity: 3
        },
               {
            name: 'iphone 16',
            price:  329330,
            description: 'number one phone',
            long_description: 'from the best brand ever and most popular phone in the world',
            image: 'public/images/anh-nhat-5tYI4uvnoJk-unsplash.jpg',
            brand: 'Apple',
            quantity: 7
        },
               {
            name: 'Samsung S21 ultra 5G',
            price: 120899,
            description: 'lightning fast phone',
            long_description: 'if you want a fast phone with a great camera, this is the phone for you. It has a great camera, a long lasting battery, and a beautiful design.',
            image: 'public/images/anh-nhat-EAxD2WHqxmY-unsplash.jpg',
            brand: 'Samsung',
            quantity: 5
        },
               {
            name: 'iphone 16 pro max',
            price:  129999,
            description: 'lightening fast phone',
            long_description: 'want a fast phone with a great camera, this is the phone for you. It has a great camera, a long lasting battery, and a beautiful design.',
            image: 'public/images/igor-omilaev-lDWTfYhZ85w-unsplash.jpg',
            brand: 'Apple',
            quantity: 10
        }
       ]
       const selectedProduct = ref(null)

       return{
           products,
           selectedProduct
       }
   },
   actions:{
       updateSelectedProduct (payload) {
           this.selectedProduct = payload
       },
   },
   persist: true,
})
