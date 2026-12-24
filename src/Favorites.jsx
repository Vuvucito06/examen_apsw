import React from 'react'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { services } from './services'
import ServiceCard from './ServiceCard'

export default function Favorites({ favorites, onRemoveFavorite }) {
  const savedServices = services.filter(item => favorites.includes(item.id))

  return <>
    <h1>Servicii favorite ({savedServices.length})</h1>
    {savedServices.length === 0 ? (
      <>
        <p>Nu ai salvat încă niciun serviciu la favorite.</p>
        <Link to="/">Înapoi la catalog</Link>
      </>
    ) : (
      <div className="grid">
        {savedServices.map(item => (
          <ServiceCard key={item.id} service={item}>
            <button
              type="button"
              className="saved"
              onClick={() => onRemoveFavorite(item.id)}
            >
              <Heart size={16} fill="currentColor" />
              Elimină din favorite
            </button>
          </ServiceCard>
        ))}
      </div>
    )}
  </>
}
