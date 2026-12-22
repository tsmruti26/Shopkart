import { useMemo, useState } from 'react'
import { CartContext } from './CartContext'

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  function addItem(productId, quantity = 1) {
    setItems((currentItems) => {
      const existing = currentItems.find((item) => item.productId === productId)
      if (existing) {
        return currentItems.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }

      return [...currentItems, { productId, quantity }]
    })
  }

  function setQuantity(productId, quantity) {
    setItems((currentItems) => currentItems
      .map((item) => (item.productId === productId ? { ...item, quantity } : item))
      .filter((item) => item.quantity > 0))
  }

  function removeItem(productId) {
    setItems((currentItems) => currentItems.filter((item) => item.productId !== productId))
  }

  const value = useMemo(() => ({
    items,
    addItem,
    setQuantity,
    removeItem,
    itemCount: items.reduce((total, item) => total + item.quantity, 0),
  }), [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
