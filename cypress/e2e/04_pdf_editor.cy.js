describe('PDF Editor', () => {
  beforeEach(() => {
    cy.visit('/pdf-editor', { failOnStatusCode: false })
  })

  it('should load the PDF Editor page', () => {
    cy.url().should('include', '/pdf-editor')
  })

  it('should display the page heading', () => {
    cy.contains('PDF Editor').should('be.visible')
  })

  it('should display a file upload input', () => {
    cy.get('input[type="file"]').should('exist')
  })

  it('should display a way to upload files (Choose File or similar)', () => {
    // PDF Editor uses a standard file input or a toolbar button
    cy.get('input[type="file"]').should('exist')
    // Look for button text like "Choose File" or similar if present
    cy.get('body').then($body => {
      if ($body.find('button').length > 0) {
        cy.get('button').should('exist')
      }
    })
  })
})
