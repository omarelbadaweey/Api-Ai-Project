
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from './components/Header'
import Footer from './components/Footer'
import LoadingSpinner from './components/LoadingSpinner'
import Datas from './components/Data'

function App() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        setData(res.data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching data:', error)
        setError('Failed to load posts')
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 flex flex-col">
      <Header postCount={data.length} />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="text-center text-white">
            <p className="text-xl">{error}</p>
          </div>
        ) : (
          <Datas data={data} />
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App