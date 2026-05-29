import { useEffect, useState } from "react"

import Home from "./pages/Home"

import LoaderScreen from "@/components/effects/LoaderScreen"

const App = () => {
  const [loading, setLoading] =
    useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading && <LoaderScreen />}

      {!loading && <Home />}
    </>
  )
}

export default App