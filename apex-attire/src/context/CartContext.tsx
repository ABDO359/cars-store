import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

// Define individual Cart Item
export interface CartItem {
    id: string;        // Product ID
    cartItemId: string; // Unique ID for the cart (needed if same product added in different sizes)
    name: string;
    price: string;
    image: string;
    size: string;
    quantity: number;
}

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: Omit<CartItem, 'cartItemId'>) => void;
    removeFromCart: (cartItemId: string) => void;
    updateQuantity: (cartItemId: string, quantity: number) => void;
    isCartOpen: boolean;
    toggleCart: () => void;
    cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (newItem: Omit<CartItem, 'cartItemId'>) => {
        setCartItems(prev => {
            // Check if item with same ID and SIZE already exists
            const existingItem = prev.find(item => item.id === newItem.id && item.size === newItem.size);

            if (existingItem) {
                // Increment quantity
                return prev.map(item =>
                    item.cartItemId === existingItem.cartItemId
                        ? { ...item, quantity: item.quantity + newItem.quantity }
                        : item
                );
            }

            // Create new cart item with unique cartItemId
            return [...prev, { ...newItem, cartItemId: `${newItem.id}-${newItem.size}-${Date.now()}` }];
        });
    };

    const removeFromCart = (cartItemId: string) => {
        setCartItems(prev => prev.filter(item => item.cartItemId !== cartItemId));
    };

    const updateQuantity = (cartItemId: string, quantity: number) => {
        if (quantity < 1) return;
        setCartItems(prev => prev.map(item =>
            item.cartItemId === cartItemId ? { ...item, quantity } : item
        ));
    };

    const toggleCart = () => setIsCartOpen(prev => !prev);

    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, isCartOpen, toggleCart, cartCount }}>
            {children}
        </CartContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
