import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BackgroundLayer from '@/components/BackgroundLayer'

describe('BackgroundLayer', () => {
  it('renders a flat surface with no gradient overlay', () => {
    const { container } = render(<BackgroundLayer />)
    const layer = container.firstElementChild as HTMLElement

    expect(layer.className).toContain('bg-background')
    expect(layer.className).toContain('[[data-theme=light]_&]:bg-muted')
    expect(layer.children).toHaveLength(0)

    const allClasses = [layer, ...layer.querySelectorAll('*')].flatMap((el) =>
      Array.from(el.classList),
    )
    expect(allClasses.some((c) => c.includes('linear-gradient'))).toBe(false)
    expect(allClasses.some((c) => c.includes('480px'))).toBe(false)
  })
})
