describe('Contact Form', () => {
  beforeEach(() => {
    cy.visit('/contact', { failOnStatusCode: false })
  })

  it('should load the Contact page', () => {
    cy.url().should('include', '/contact')
  })

  it('should display the page heading', () => {
    cy.contains('Contact').should('be.visible')
  })

  it('should display a contact form', () => {
    cy.get('form').should('be.visible')
  })

  it('should have a Name field', () => {
    cy.get('input[name="name"], input[placeholder*="name" i], input[id*="name" i]').should('exist')
  })

  it('should have an Email field', () => {
    cy.get('input[type="email"], input[name="email"], input[id*="email" i]').should('exist')
  })

  it('should have a Message or Subject field', () => {
    cy.get('textarea, input[name="message"], input[name="subject"]').should('exist')
  })

  it('should have a Submit button', () => {
    cy.get('button[type="submit"], input[type="submit"]').should('exist')
  })

  it('should show validation when submitting empty form', () => {
    cy.get('button[type="submit"], input[type="submit"]').first().click()
    cy.get('input:invalid, textarea:invalid, [class*="error"], [class*="invalid"]').should('exist')
  })

  it('should allow filling out the email field', () => {
    cy.get('input[type="email"], input[name="email"]').first()
      .type('test@example.com')
      .should('have.value', 'test@example.com')
  })

  it('should allow filling out all fields', () => {
    cy.get('input[name="name"], input[placeholder*="name" i], input[id*="name" i]').first().type('Test User')
    cy.get('input[type="email"]').first().type('test@example.com')
    cy.get('textarea').first().type('This is a test message from Cypress.')
    cy.get('button[type="submit"], input[type="submit"]').should('be.visible')
  })
})
