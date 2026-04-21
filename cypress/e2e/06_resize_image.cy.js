describe('Resize Image', () => {
  beforeEach(() => {
    cy.visit('/resize-image', { failOnStatusCode: false })
  })

  it('should load the Resize Image page', () => {
    cy.url().should('include', '/resize-image')
  })

  it('should display the page heading', () => {
    cy.contains('Resize Image').should('be.visible')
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

  it('should upload an image and show the Resize button', () => {
    cy.get('input[type="file"]', { force: true })
      .selectFile('cypress/fixtures/test-image.png', { force: true })
    cy.contains(/resize/i, { timeout: 10000 }).should('be.visible')
  })

  it('should show width and height inputs after upload', () => {
    cy.get('input[type="file"]', { force: true })
      .selectFile('cypress/fixtures/test-image.png', { force: true })
    cy.get('input[type="number"]', { timeout: 10000 }).should('have.length.gte', 1)
  })
})
