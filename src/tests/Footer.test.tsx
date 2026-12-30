import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Footer from '../components/Footer'

describe('Footer', () => {
  it('credits Jackson Yandell in the site footer', () => {
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toHaveTextContent('© Jackson Yandell. All rights reserved.')
  })
})
