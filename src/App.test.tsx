import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('PawsMatch App', () => {
  it('renders the header with PawsMatch branding', () => {
    render(<App />)
    expect(screen.getByText('PawsMatch')).toBeInTheDocument()
    expect(screen.getByText('Encuentra a tu compañero perfecto')).toBeInTheDocument()
  })

  it('renders pet cards in the catalog', () => {
    render(<App />)
    expect(screen.getAllByText('Max').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Luna').length).toBeGreaterThan(0)
  })

  it('shows the swipe card section initially', () => {
    render(<App />)
    expect(screen.getByLabelText(/Tarjeta de mascota/i)).toBeInTheDocument()
  })

  it('filters pets by type showing only cats', () => {
    render(<App />)
    fireEvent.click(screen.getByText(/🐈 gato/i))
    expect(screen.getAllByText('Luna').length).toBeGreaterThan(0)
    expect(screen.queryByText('Max')).not.toBeInTheDocument()
  })

  it('filters pets by location', () => {
    render(<App />)
    const select = screen.getByLabelText('Filtrar por ubicación')
    fireEvent.change(select, { target: { value: 'Guadalajara' } })
    expect(screen.getAllByText('Luna').length).toBeGreaterThan(0)
    expect(screen.queryByText('Mochi')).not.toBeInTheDocument()
  })

  it('navigates to matches tab', () => {
    render(<App />)
    fireEvent.click(screen.getByText(/❤️ Mis Matches/))
    expect(screen.getByLabelText(/Mis matches/i)).toBeInTheDocument()
  })

  it('shows match count badge after liking', async () => {
    render(<App />)
    fireEvent.click(screen.getByLabelText('Like'))
    await waitFor(() => {
      expect(screen.getByText('1')).toBeInTheDocument()
    }, { timeout: 1000 })
  })

  it('shows empty matches message initially', () => {
    render(<App />)
    fireEvent.click(screen.getByText(/❤️ Mis Matches/))
    expect(screen.getByText('Aún no tienes matches. ¡Explora y da like!')).toBeInTheDocument()
  })
})
