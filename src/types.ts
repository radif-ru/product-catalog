/** Товар каталога: только поля, которые выводит приложение. */
export interface Product {
  id: number
  title: string
  category: string
  price: number
}

/** Ответ DummyJSON на `GET /products?limit=30`: объект с массивом товаров. */
export interface ProductsResponse {
  products: Product[]
}

/** Состояние загрузки списка товаров. */
export type LoadStatus = 'loading' | 'ready' | 'error'
