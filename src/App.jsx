import React, { useState, useEffect } from 'react'
import TrackList from './components/TrackList/TrackList'
import './App.css'

function App() {
  const [tracks, setTracks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchData() {
      try {
        console.log('Пробуем URL: https://kitek.ktkv.dev/songs.json')
        const response = await fetch('https://kitek.ktkv.dev/songs.json')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const data = await response.json()
        console.log('Данные успешно загружены')
        
        // Извлекаем треки из структуры {added_at, track}
        const extractedTracks = data.map(item => item.track)
        
        // Покажем структуру первого трека для отладки
        if (extractedTracks.length > 0) {
          console.log('Структура извлеченного трека:', extractedTracks[0])
          console.log('Ключи извлеченного трека:', Object.keys(extractedTracks[0]))
        }
        
        setTracks(extractedTracks)
      } catch (err) {
        console.error('Ошибка загрузки:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }      
    }

    fetchData()
  }, [])

  if (loading) {
    return <div className="loading">Загрузка треков...</div>
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Список треков ({tracks.length})</h1>
      </header>
      <main className="app-main">
        <TrackList tracks={tracks} />
      </main>
    </div>
  )
}

export default App