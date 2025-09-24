import React from 'react'
import './TrackItem.css'

function TrackItem({ track, number }) {
  // Защита от undefined
  if (!track) {
    return (
      <li className="track-item">
        <div className="track-number">{number}</div>
        <div className="track-main">
          <div className="track-info">
            <div className="track-name">Трек не загружен</div>
          </div>
        </div>
      </li>
    )
  }

  // Получаем данные из реальной структуры
  const trackName = track.name || 'Без названия'
  const artists = track.artists ? track.artists.map(artist => artist.name).join(', ') : 'Неизвестный артист'
  const albumName = track.album?.name || 'Без альбома'
  const imageUrl = track.album?.images?.[0]?.url || '/placeholder-album.jpg'
  const duration = track.duration_ms ? formatDuration(track.duration_ms) : '0:00'
  const popularity = track.popularity || 0

  return (
    <li className="track-item">
      <div className="track-number">{number}</div>
      <div className="track-main">
        <img
          src={imageUrl}
          alt={albumName}
          className="album-art"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjRjBGMEYwIi8+Cjx0ZXh0IHg9IjMwIiB5PSIzMCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj7Qn9C+0LrQsNC30LjRgtGMPC90ZXh0Pgo8L3N2Zz4K'
          }}
        />
        <div className="track-info">
          <div className="track-name">{trackName}</div>
          <div className="track-artists">{artists}</div>
          <div className="track-album">{albumName}</div>
        </div>
      </div>
      <div className="track-meta">
        <div className="duration">{duration}</div>
        <div className="popularity">♪ {popularity}</div>
      </div>
    </li>
  )

  function formatDuration(ms) {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }
}

export default TrackItem