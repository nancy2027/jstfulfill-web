import { getProductById, getAllProductIds } from '@/lib/api'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  const ids = await getAllProductIds()
  return ids.map((id: string) => ({ id }))
}

// ✅ 修正 generateMetadata：先 await params
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  // 关键修改：先 await params，再解构 id
  const { id } = await params
  const product = await getProductById(id)
  if (!product) return { title: '产品不存在' }
  return {
    title: `${product.name} | JSTfulfill`,
    description: `Price: $${product.basePrice}. No MOQ.`,
  }
}

// ✅ 修正 ProductPage：先 await params
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // 关键修改：先 await params，再解构 id
  const { id } = await params
  const product = await getProductById(id)
  if (!product) notFound()

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="text-2xl text-gray-600 mt-4">${product.basePrice}</p>
      <a
        href={`https://app.jstfulfill.com/import/${product.id}`}
        className="mt-8 inline-block bg-blue-600 text-white px-8 py-3 rounded-lg"
      >
        Import to my store →
      </a>
    </div>
  )
}

export const revalidate = 3600