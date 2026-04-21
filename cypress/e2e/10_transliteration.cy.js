describe('Transliteration Tool', () => {
  beforeEach(() => {
    cy.visit('/transliteration', { failOnStatusCode: false })
  })

  it('should load the Transliteration page', () => {
    cy.url().should('include', '/transliteration')
  })

  it('should display the textarea input', () => {
    cy.get('textarea', { timeout: 8000 }).should('exist')
  })

  it('should display the Translate button', () => {
    cy.get('[aria-label="Translate"], button.btn', { timeout: 8000 })
      .should('exist')
  })

  it('should display the Clear button', () => {
    cy.get('[aria-label="Clear"]', { timeout: 8000 }).should('exist')
  })

  it('should allow typing in the textarea', () => {
    cy.get('textarea', { timeout: 8000 }).first()
      .type('hello')
      .should('have.value', 'hello')
  })

  it('should allow clearing the textarea', () => {
    cy.get('textarea', { timeout: 8000 }).first()
      .type('test input')
      .clear()
      .should('have.value', '')
  })
})
