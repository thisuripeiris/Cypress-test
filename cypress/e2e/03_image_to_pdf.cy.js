describe('Image to PDF', () => {
  beforeEach(() => {
    cy.visit('/image-to-pdf', { failOnStatusCode: false })
  })

  it('should load the Image to PDF page', () => {
    cy.url().should('include', '/image-to-pdf')
  })

  it('should display the page heading', () => {
    cy.contains('Image → PDF').should('exist')
  })

  it('should display a file upload input', () => {
    cy.get('input[type="file"]').should('exist')
  })

  it('should display the drag and drop zone', () => {
    cy.contains(/drag and drop/i).should('be.visible')
  })

  it('should display a Select Images or Select Files button', () => {
    cy.contains(/select images|select files/i).should('be.visible')
  })

  it('should upload an image and show a Create PDF button', () => {
    cy.get('input[type="file"]', { force: true })
      .selectFile('cypress/fixtures/test-image.png', { force: true })
    cy.contains(/create pdf/i, { timeout: 10000 }).should('be.visible')
  })
})
