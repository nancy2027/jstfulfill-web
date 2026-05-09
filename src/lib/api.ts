export async function getProducts() {
  return {
    products: [
      { id: '1', name: '测试产品 1', basePrice: 29.99 },
      { id: '2', name: '测试产品 2', basePrice: 49.99 },
      { id: '3', name: '测试产品 3', basePrice: 99.99 },
    ]
  }
}

export async function getProductById(id: string) {
  const products: Record<string, any> = {
    '1': { id: '1', name: '测试产品 1', basePrice: 29.99, description: '这是测试产品 1' },
    '2': { id: '2', name: '测试产品 2', basePrice: 49.99, description: '这是测试产品 2' },
    '3': { id: '3', name: '测试产品 3', basePrice: 99.99, description: '这是测试产品 3' },
  }
  
  return products[id] || null
}

export async function getAllProductIds() {
  return ['1', '2', '3']
}