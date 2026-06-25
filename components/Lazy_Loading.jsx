import React, { lazy, Suspense, useState } from 'react'

const User = lazy(() => import('./UserLazy'))

export const Lazy_Loading = () => {

  const [load, setLoad] = useState(false)

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center gap-6">

  <h1 className="text-4xl font-bold text-slate-800">
    Lazy Loading
  </h1>

  {
    load
      ? (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
          <Suspense
            fallback={
              <h3 className="text-xl font-semibold text-[#06B28B] animate-pulse">
                Loading...
              </h3>
            }
          >
            <User />
          </Suspense>
        </div>
      )
      : null
  }

  <button
    onClick={() => setLoad(true)}
    className="bg-[#06B28B] hover:bg-[#059474] text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
  >
    🚀 Load User
  </button>

</div>
  )
}
