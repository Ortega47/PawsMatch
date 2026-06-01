import { useState } from 'react'
import './App.css'

type Pet = {
  id: number
  name: string
  type: 'perro' | 'gato' | 'conejo' | 'ave'
  breed: string
  age: string
  location: string
  emoji: string
  description: string
  photo: string
}

const PETS: Pet[] = [
  { id: 1, name: 'Max', type: 'perro', breed: 'Golden Retriever', age: '2 años', location: 'Ciudad de México', emoji: '🐕', description: 'Juguetón y cariñoso. Le encanta correr en el parque.', photo: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop' },
  { id: 2, name: 'Luna', type: 'gato', breed: 'Siamés', age: '3 años', location: 'Guadalajara', emoji: '🐈', description: 'Tranquila e independiente. Perfecta para departamentos.', photo: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop' },
  { id: 3, name: 'Paco', type: 'perro', breed: 'Beagle', age: '1 año', location: 'Monterrey', emoji: '🐶', description: 'Curioso y aventurero. Ideal para familias activas.', photo: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400&h=400&fit=crop' },
  { id: 4, name: 'Mochi', type: 'conejo', breed: 'Holland Lop', age: '8 meses', location: 'Ciudad de México', emoji: '🐇', description: 'Suave y adorable. Le encanta explorar su espacio.', photo: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&h=400&fit=crop' },
  { id: 5, name: 'Kira', type: 'gato', breed: 'Maine Coon', age: '4 años', location: 'Puebla', emoji: '🐱', description: 'Majestuosa y sociable. Se lleva bien con niños.', photo: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=400&h=400&fit=crop' },
  { id: 6, name: 'Buddy', type: 'perro', breed: 'Labrador', age: '3 años', location: 'Guadalajara', emoji: '🦮', description: 'Leal y obediente. Entrenado y muy inteligente.', photo: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=400&fit=crop' },
  { id: 7, name: 'Pío', type: 'ave', breed: 'Periquito', age: '1 año', location: 'Monterrey', emoji: '🦜', description: 'Colorido y parlanchín. Aprende palabras rápidamente.', photo: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=400&fit=crop' },
  { id: 8, name: 'Nala', type: 'gato', breed: 'Bengalí', age: '2 años', location: 'Ciudad de México', emoji: '🐈‍⬛', description: 'Energética y juguetona. Ama trepar y explorar.', photo: 'https://images.unsplash.com/photo-1561948955-570b270e7c36?w=400&h=400&fit=crop' },
  { id: 9, name: 'Rocky', type: 'perro', breed: 'Bulldog Francés', age: '5 años', location: 'Puebla', emoji: '🐾', description: 'Relajado y afectuoso. Perfecto para espacios pequeños.', photo: 'https://images.unsplash.com/photo-1583511655826-05700d52f4d9?w=400&h=400&fit=crop' },
  { id: 10, name: 'Coco', type: 'ave', breed: 'Cacatúa', age: '3 años', location: 'Guadalajara', emoji: '🦚', description: 'Inteligente y social. Le encanta la música y bailar.', photo: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=400&fit=crop' },
  { id: 11, name: 'Tobby', type: 'conejo', breed: 'Rex', age: '1 año', location: 'Monterrey', emoji: '🐰', description: 'Pelaje suave como terciopelo. Muy dócil y curioso.', photo: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&h=400&fit=crop' },
  { id: 12, name: 'Mía', type: 'perro', breed: 'Pomerania', age: '2 años', location: 'Ciudad de México', emoji: '🐩', description: 'Esponjosa y enérgica. Llama la atención a donde va.', photo: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop' },
]

const PET_TYPES = ['todos', 'perro', 'gato', 'conejo', 'ave'] as const
const LOCATIONS = ['todas', 'Ciudad de México', 'Guadalajara', 'Monterrey', 'Puebla']
const TYPE_EMOJI: Record<string, string> = { todos: '🐾', perro: '🐕', gato: '🐈', conejo: '🐇', ave: '🦜' }

export default function App() {
  const [typeFilter, setTypeFilter] = useState<string>('todos')
  const [locationFilter, setLocationFilter] = useState('todas')
  const [liked, setLiked] = useState<Set<number>>(new Set())
  const [passed, setPassed] = useState<Set<number>>(new Set())
  const [activeTab, setActiveTab] = useState<'catalog' | 'matches'>('catalog')
  const [swipeAnim, setSwipeAnim] = useState<'like' | 'pass' | null>(null)

  const swipeQueue = PETS.filter((p) => {
    const matchType = typeFilter === 'todos' || p.type === typeFilter
    const matchLoc = locationFilter === 'todas' || p.location === locationFilter
    return matchType && matchLoc && !liked.has(p.id) && !passed.has(p.id)
  })

  const catalogFiltered = PETS.filter((p) => {
    const matchType = typeFilter === 'todos' || p.type === typeFilter
    const matchLoc = locationFilter === 'todas' || p.location === locationFilter
    return matchType && matchLoc
  })

  const matchedPets = PETS.filter((p) => liked.has(p.id))
  const currentPet = swipeQueue[0] ?? null

  function handleLike(id: number) {
    setSwipeAnim('like')
    setTimeout(() => {
      setLiked((prev) => new Set(prev).add(id))
      setSwipeAnim(null)
    }, 350)
  }

  function handlePass(id: number) {
    setSwipeAnim('pass')
    setTimeout(() => {
      setPassed((prev) => new Set(prev).add(id))
      setSwipeAnim(null)
    }, 350)
  }

  function resetFilters() {
    setTypeFilter('todos')
    setLocationFilter('todas')
    setPassed(new Set())
  }

  return (
    <div className="pm-app">
      <header className="pm-header">
        <div className="pm-header-inner">
          <div className="pm-logo">
            <span>🐾</span>
            <span className="pm-logo-text">PawsMatch</span>
          </div>
          <p className="pm-tagline">Encuentra a tu compañero perfecto</p>
        </div>
      </header>

      <nav className="pm-nav">
        <button
          className={`pm-nav-btn ${activeTab === 'catalog' ? 'pm-nav-btn--active' : ''}`}
          onClick={() => setActiveTab('catalog')}
        >
          🔍 Explorar
        </button>
        <button
          className={`pm-nav-btn ${activeTab === 'matches' ? 'pm-nav-btn--active' : ''}`}
          onClick={() => setActiveTab('matches')}
        >
          ❤️ Mis Matches
          {liked.size > 0 && <span className="pm-nav-badge">{liked.size}</span>}
        </button>
      </nav>

      <main className="pm-main">
        {activeTab === 'catalog' && (
          <>
            <section className="pm-filters" aria-label="Filtros">
              <div className="pm-filter-group">
                <label className="pm-filter-label">Tipo de mascota</label>
                <div className="pm-filter-chips">
                  {PET_TYPES.map((t) => (
                    <button
                      key={t}
                      className={`pm-chip ${typeFilter === t ? 'pm-chip--active' : ''}`}
                      onClick={() => setTypeFilter(t)}
                    >
                      {TYPE_EMOJI[t]} {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="pm-filter-group">
                <label className="pm-filter-label">Ubicación</label>
                <select
                  className="pm-select"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  aria-label="Filtrar por ubicación"
                >
                  {LOCATIONS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </section>

            <section className="pm-swipe-section" aria-label="Tarjeta de mascota">
              {currentPet ? (
                <div className="pm-card-stack">
                  <article
                    className={`pm-card${swipeAnim === 'like' ? ' pm-card--swipe-right' : ''}${swipeAnim === 'pass' ? ' pm-card--swipe-left' : ''}`}
                    aria-label={`Mascota: ${currentPet.name}`}
                  >
                    <div className="pm-card-photo-wrap">
                      <img
                        src={currentPet.photo}
                        alt={currentPet.name}
                        className="pm-card-photo"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                      />
                      <div className="pm-card-photo-fallback">{currentPet.emoji}</div>
                      <div className="pm-card-type-badge">{TYPE_EMOJI[currentPet.type]} {currentPet.type}</div>
                    </div>
                    <div className="pm-card-info">
                      <div className="pm-card-top">
                        <h2 className="pm-card-name">{currentPet.name}</h2>
                        <span className="pm-card-age">{currentPet.age}</span>
                      </div>
                      <p className="pm-card-breed">{currentPet.breed}</p>
                      <p className="pm-card-location">📍 {currentPet.location}</p>
                      <p className="pm-card-desc">{currentPet.description}</p>
                    </div>
                    <div className="pm-card-actions">
                      <button
                        className="pm-btn pm-btn--pass"
                        onClick={() => handlePass(currentPet.id)}
                        aria-label="Pasar"
                        disabled={swipeAnim !== null}
                      >
                        ✕
                      </button>
                      <button
                        className="pm-btn pm-btn--like"
                        onClick={() => handleLike(currentPet.id)}
                        aria-label="Like"
                        disabled={swipeAnim !== null}
                      >
                        ❤️
                      </button>
                    </div>
                  </article>
                  <p className="pm-queue-count">{swipeQueue.length} mascota{swipeQueue.length !== 1 ? 's' : ''} disponible{swipeQueue.length !== 1 ? 's' : ''}</p>
                </div>
              ) : (
                <div className="pm-empty">
                  <span>🐾</span>
                  <p>No hay más mascotas con estos filtros.</p>
                  <button className="pm-reset-btn" onClick={resetFilters}>Ver todas</button>
                </div>
              )}
            </section>

            <section className="pm-catalog" aria-label="Catálogo de mascotas">
              <h2 className="pm-section-title">Catálogo</h2>
              <div className="pm-grid">
                {catalogFiltered.map((pet) => (
                  <article
                    key={pet.id}
                    className={`pm-thumb${liked.has(pet.id) ? ' pm-thumb--liked' : ''}${passed.has(pet.id) ? ' pm-thumb--passed' : ''}`}
                    aria-label={pet.name}
                  >
                    <div className="pm-thumb-photo-wrap">
                      <img src={pet.photo} alt={pet.name} className="pm-thumb-photo" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                      <div className="pm-thumb-fallback">{pet.emoji}</div>
                    </div>
                    <div className="pm-thumb-info">
                      <span className="pm-thumb-name">{pet.name}</span>
                      <span className="pm-thumb-loc">📍 {pet.location}</span>
                    </div>
                    {liked.has(pet.id) && <div className="pm-thumb-status pm-thumb-status--liked">❤️</div>}
                    {passed.has(pet.id) && <div className="pm-thumb-status pm-thumb-status--passed">✕</div>}
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'matches' && (
          <section className="pm-matches" aria-label="Mis matches">
            <h2 className="pm-section-title">Mis Matches ❤️</h2>
            {matchedPets.length === 0 ? (
              <div className="pm-empty">
                <span>💔</span>
                <p>Aún no tienes matches. ¡Explora y da like!</p>
                <button className="pm-reset-btn" onClick={() => setActiveTab('catalog')}>Explorar mascotas</button>
              </div>
            ) : (
              <div className="pm-matches-grid">
                {matchedPets.map((pet) => (
                  <article key={pet.id} className="pm-match-card" aria-label={`Match: ${pet.name}`}>
                    <div className="pm-match-photo-wrap">
                      <img src={pet.photo} alt={pet.name} className="pm-match-photo" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                      <div className="pm-match-fallback">{pet.emoji}</div>
                    </div>
                    <div className="pm-match-info">
                      <h3 className="pm-match-name">{pet.name}</h3>
                      <p className="pm-match-breed">{pet.breed} · {pet.age}</p>
                      <p className="pm-match-loc">📍 {pet.location}</p>
                      <p className="pm-match-desc">{pet.description}</p>
                    </div>
                    <div className="pm-match-badge">❤️ Match!</div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="pm-footer">
        <p>PawsMatch — Conectando mascotas con familias 🐾</p>
      </footer>
    </div>
  )
}
