import { render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import ContactSection from '@/components/ContactSection'

describe('ContactSection footer', () => {
  it('identifies Next.js without embedding a version that can drift', () => {
    render(<ContactSection />)

    const footer = screen.getByText('Built with Next.js').closest('footer')
    expect(footer).toHaveTextContent('Built with Next.js')
    expect(footer?.textContent).not.toMatch(/Built with Next\.js\s+\d/)
  })

  it('does not bake a build-time year into the server HTML', () => {
    const html = renderToString(<ContactSection />)
    expect(html).not.toContain(String(new Date().getFullYear()))
  })

  it('shows the current year after mount', () => {
    render(<ContactSection />)
    const footer = screen.getByText('Built with Next.js').closest('footer')
    expect(footer?.textContent).toContain(`© ${new Date().getFullYear()} Hansen.`)
  })
})
