export interface User {
  id: string
  name: string
  email: string
  avatarUrl?: string
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  stock: number
}
