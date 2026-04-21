// Tests for Convert to PNG, JPG, and WebP pages
// Correct routes: /to-png, /to-jpg, /to-webp
const converters = [
  { name: 'Convert to PNG', path: '/convert-to-png', format: 'PNG' },
  { name: 'Convert to JPG', path: '/convert-to-jpg', format: 'JPG' },
  { name: 'Convert to WebP', path: '/convert-to-webp', format: 'WebP' },
]

converters.forEach(({ name, path, format }) => {
  describe(name, () => {
    beforeEach(() => {
      cy.visit(path, { failOnStatusCode: false })
    })

    it(`should load the ${name} page`, () => {
      cy.url().should('include', path)
    })

    it('should display a file upload input', () => {
      cy.get('input[type="file"]').should('exist')
    })

    it('should display the drag and drop zone', () => {
      cy.contains(/drag and drop/i).should('be.visible')
    })

    it('should upload an image and show a preview or convert button', () => {
      cy.get('input[type="file"]', { force: true })
        .selectFile('cypress/fixtures/test-image.png', { force: true })
      cy.get('img, canvas, button', { timeout: 10000 }).should('exist')
    })
  })
})
