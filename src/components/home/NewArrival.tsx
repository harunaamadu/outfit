import React from 'react'
import { Title } from './ui'
import ProductGrid from '../product/ProductGrid'
import { getProducts } from '@/lib/fetch'

const NewArrivalTitle = () => {
    return {
        title: 'New',
        highlight: 'Arrivals',
        label: 'View All',
        href: '/products?new=true',
        subtitle: 'Check out the latest additions to our collection'
    }
}

const newProducts = getProducts({ isNew: true })

const NewArrival = () => {
  return (
    <section className='w-full min-h-full'>
        <div className="max-w-360 w-full mx-auto px-4 md:px-8 py-8 md:py-12">
            <Title {...NewArrivalTitle()} />

            <div className="flex w-full">
                <ProductGrid products={newProducts} />
            </div>
        </div>
    </section>
  )
}

export default NewArrival