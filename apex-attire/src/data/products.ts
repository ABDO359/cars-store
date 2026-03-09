export interface Product {
    id: string;
    name: string;
    price: string;
    originalPrice?: string;
    image: string;
    description: string;
}

export const categoryProducts: Product[] = [
    {
        id: 'cat1',
        name: 'HOODIES',
        price: '250 DH',
        originalPrice: '280 DH',
        image: '/collection/C1.jpeg',
        description: 'Explore our premium collection of Heavyweight French Terry Cotton Hoodies. Designed for comfort, longevity, and a structural streetwear fit.'
    },
    {
        id: 'cat2',
        name: 'T-SHIRTS',
        price: '200 DH',
        image: '/collection/C2.jpeg',
        description: 'Luxury heavyweight cotton tees with dropped shoulders and a boxy, architectural fit. Perfect for layering or as a daily essential.'
    },
    {
        id: 'cat3',
        name: 'JACKETS',
        price: '250 DH',
        image: '/collection/C3.jpeg',
        description: 'Outerwear crafted with precision. Our jackets combine technical fabrics with a sleek, minimalist silhouette for the modern urban environment.'
    },
    {
        id: 'cat4',
        name: 'PANTS',
        price: '230 DH',
        originalPrice: '250 DH',
        image: '/collection/C4.jpeg',
        description: 'Functional, versatile, and elevated. Our pants feature relaxed fits, premium hardware, and durable materials meant to age gracefully over time.'
    },
    {
        id: 'cat5',
        name: 'ACCESSORIES',
        price: '200 DH',
        image: '/collection/C5.jpeg',
        description: 'The finishing touches to any outfit. Explore our curated selection of headwear, bags, and everyday carry essentials.'
    },
];

export const storeProducts: Product[] = [
    {
        id: 'p1',
        name: 'Vintage 911 Tee',
        price: '220 DH',
        originalPrice: '240 DH',
        image: '/products/P1.jpeg',
        description: 'A tribute to automotive heritage. This tee features an oversized fit, vintage wash, and a distressed graphic inspired by the golden era of motorsport.'
    },
    {
        id: 'p2',
        name: 'AMG CLS63 Hoodie',
        price: '250 DH',
        image: '/products/P2.jpeg',
        description: 'Heavyweight loopback cotton construction. Designed with an ultra-boxy, cropped portrait, embodying luxury performance aesthetics.'
    },
    {
        id: 'p3',
        name: 'RS6 Avant Oversized',
        price: '210 DH',
        image: '/products/P3.jpeg',
        description: 'Sleek, aggressive, and incredibly rare. This oversized tee mirrors the stealthy, high-performance nature of its namesake.'
    },
    {
        id: 'p4',
        name: 'G63 Essential Hoodie',
        price: '240 DH',
        originalPrice: '250 DH',
        image: '/products/P4.jpeg',
        description: 'Uncompromising presence. Constructed from our thickest 450GSM cotton fleece for an imposing, rigid structure that holds its shape flawlessly.'
    },
    {
        id: 'p5',
        name: 'M3 E30 Retro Tee',
        price: '200 DH',
        image: '/products/P5.jpeg',
        description: 'Nostalgic, timeless design printed on our premium washed black cotton blank. Features a seamless collar and reinforced drop shoulders.'
    },
    {
        id: 'p6',
        name: 'E63S Track Hoodie',
        price: '250 DH',
        image: '/products/P6.jpeg',
        description: 'Stealth luxury. Subtle tonal branding, hidden pockets, and a tailored oversized fit meant to dominate the streets.'
    },
    {
        id: 'p7',
        name: 'M4 Comp Tech Tee',
        price: '210 DH',
        image: '/products/P7.jpeg',
        description: 'Engineered for breathability without collapsing the structure. A tech-forward cotton blend provides a luxurious drape and cool feel.'
    },
    {
        id: 'p8',
        name: 'GT3 RS Heavyweight',
        price: '250 DH',
        originalPrice: '270 DH',
        image: '/products/P8.jpeg',
        description: 'The pinnacle of our collection. Extravagant 500GSM fleece, double-lined hood, and exquisite embroidery detailing. Truly built for the apex.'
    }
];

// Helper to get all products combined
export const allProducts: Product[] = [...categoryProducts, ...storeProducts];

// Helper to find a specific product by ID
export const getProductById = (id: string): Product | undefined => {
    return allProducts.find(product => product.id === id);
};

// Helper to get 'Similar Products' by excluding current product ID
export const getSimilarProducts = (currentId: string, limit = 4): Product[] => {
    return storeProducts.filter(p => p.id !== currentId).slice(0, limit);
};
