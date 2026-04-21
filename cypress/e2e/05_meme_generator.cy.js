describe('Meme Generator', () => {
  beforeEach(() => {
    cy.visit('/meme-generator', { failOnStatusCode: false })
  })

  it('should load the Meme Generator page', () => {
    cy.url().should('include', '/meme-generator')
  })

  it('should display the page heading', () => {
    cy.contains('Meme Generator').should('be.visible')
  })

  it('should display a file upload input', () => {
    cy.get('input[type="file"]').should('exist')
  })

  it('should display the drag and drop zone', () => {
    cy.contains(/drag and drop/i).should('be.visible')
  })

  it('should display top and bottom text inputs after upload', () => {
    cy.get('input[type="file"]', { force: true })
      .selectFile('cypress/fixtures/test-image.png', { force: true })
    cy.contains(/top text|bottom text/i, { timeout: 10000 }).should('exist')
  })

  it('should upload an image and show the canvas preview', () => {
    cy.get('input[type="file"]', { force: true })
      .selectFile('cypress/fixtures/test-image.png', { force: true })
    cy.get('canvas', { timeout: 10000 }).should('be.visible')
  })
})
