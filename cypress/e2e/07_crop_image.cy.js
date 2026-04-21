describe('Crop Image', () => {
  beforeEach(() => {
    cy.visit('/crop-image', { failOnStatusCode: false })
  })

  it('should load the Crop Image page', () => {
    cy.url().should('include', '/crop-image')
  })

  it('should display a file upload input', () => {
    cy.get('input[type="file"]').should('exist')
  })

  it('should display the drag and drop zone', () => {
    cy.contains(/drag and drop/i).should('be.visible')
  })

  it('should upload an image and show a preview', () => {
    cy.get('input[type="file"]', { force: true })
      .selectFile('cypress/fixtures/test-image.png', { force: true })
    cy.get('img, canvas', { timeout: 10000 }).should('be.visible')
  })
})
