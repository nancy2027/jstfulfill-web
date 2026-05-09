export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero 区块 */}
      <section className="bg-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold text-gray-900">
          Source, brand & ship from China.
        </h1>
        <p className="mt-4 text-xl text-gray-500">
          No MOQ. 200+ countries. Ships in 5-10 days.
        </p>

        {/* CTA 跳转到 app 子域，前端不处理任何业务 */}
        <a
          href="https://app.jstfulfill.com/register"
          className="mt-8 inline-block bg-blue-600 text-white px-8 py-3 rounded-lg"
        >
          Connect your store →
        </a>
      </section>
    </main>
  )
}