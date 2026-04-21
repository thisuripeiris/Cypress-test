describe('Compress Image', () => {
  beforeEach(() => {
    cy.visit('/compress-image', { failOnStatusCode: false })
  })

  it('should load the Compress Image page', () => {
    cy.url().should('include', '/compress-image')
  })

  it('should display the page heading', () => {
    cy.contains('Compress Image').should('be.visible')
  })

  it('should display a file upload input', () => {
    cy.get('input[type="file"]').should('exist')
  })

  it('should display the drag and drop zone', () => {
    cy.contains(/drag and drop/i).should('be.visible')
  })

  it('should display a Select Files button', () => {
    cy.contains(/select files|select images/i).should('be.visible')
  })

  it('should upload an image and show the Compress button', () => {
    cy.get('input[type="file"]', { force: true })
      .selectFile('cypress/fixtures/test-image.png', { force: true })
    cy.contains(/compress/i, { timeout: 10000 }).should('be.visible')
  })
})
