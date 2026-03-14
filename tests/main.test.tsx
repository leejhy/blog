import { beforeEach, describe, expect, it, vi } from 'vitest'

const renderMock = vi.fn()
const createRootMock = vi.fn(() => ({
  render: renderMock,
}))

vi.mock('react-dom/client', () => ({
  createRoot: createRootMock,
}))

vi.mock('../src/App.tsx', () => ({
  default: () => <div>App Mock</div>,
}))

vi.mock('../src/index.css', () => ({}))

describe('main entry', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="root"></div>'
    createRootMock.mockClear()
    renderMock.mockClear()
    vi.resetModules()
  })

  it('bootstraps react app into #root', async () => {
    await import('../src/main.tsx')

    expect(createRootMock).toHaveBeenCalledTimes(1)
    expect(renderMock).toHaveBeenCalledTimes(1)
  })
})
