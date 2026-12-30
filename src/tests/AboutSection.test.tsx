import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import AboutSection from '../components/AboutSection'

describe('AboutSection', () => {
  it('identifies both artists and describes the documented songwriting origins', () => {
    render(<AboutSection />)
    expect(screen.getByRole('region', { name: 'About' })).toBeInTheDocument()
    expect(screen.getByText(/lifelong friends Chris Jackson and Kevin Yandell/i)).toBeInTheDocument()
    expect(screen.getByText(/two streets apart.*single-track cassette recorder/i)).toBeInTheDocument()
    expect(screen.queryByRole('blockquote')).not.toBeInTheDocument()
  })

  it('shows the real artist portrait with descriptive alternative text', () => {
    render(<AboutSection />)
    expect(screen.getByRole('img', { name: /Chris Jackson and Kevin Yandell seated/i }))
      .toHaveAttribute('src', '/artwork/jackson-yandell.webp')
  })
})
