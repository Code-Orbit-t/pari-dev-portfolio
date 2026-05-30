import { useEffect, useState } from "react"

import {
  Routes,
  Route,
} from "react-router-dom"

import Home from "./pages/Home"

import NotFound from "@/pages/NotFound"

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

  if (loading) {
    return <LoaderScreen />
  }

  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  )
}

export default App