import { getProducts } from '@/lib/api'
 
// 页面级 ISR：每1小时重新生成此页面
export const revalidate = 3600
 
export default async function ProductsPage() {
  // 直接 await——服务端组件可以直接用 async/await
  // 不需要 useEffect，不需要 useState，比 React 简单很多
  const { products } = await getProducts()
 
  return (
    <div className="grid grid-cols-3 gap-6 p-8">
      {products.map((p: any) => (
        <div key={p.id} className="border rounded-lg p-4">
          <h2 className="font-semibold">{p.name}</h2>
          <p>${p.basePrice}</p>
          {/* CTA 跳转到业务系统，前端不处理购物车 */}
          <a href={`https://app.jstfulfill.com/import/${p.id}`}>
            Import to store →
          </a>
        </div>
      ))}
    </div>
  )
}