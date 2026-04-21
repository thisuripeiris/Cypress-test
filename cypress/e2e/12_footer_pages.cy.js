describe('Footer Pages', () => {
  context('About Page', () => {
    beforeEach(() => {
      cy.visit('/about', { failOnStatusCode: false })
    })

    it('should load the About page', () => {
      cy.url().should('include', '/about')
    })

    it('should display the page heading', () => {
      cy.contains('About').should('be.visible')
    })

    it('should have meaningful text content', () => {
      cy.get('p').should('have.length.gte', 1)
    })
  })

  context('Privacy Policy Page', () => {
    beforeEach(() => {
      cy.visit('/privacy', { failOnStatusCode: false })
    })

    it('should load the Privacy Policy page', () => {
      cy.url().should('include', '/privacy')
    })

    it('should display the Privacy Policy heading', () => {
      cy.contains(/privacy/i).should('be.visible')
    })

    it('should have meaningful text content', () => {
      cy.get('p').should('have.length.gte', 1)
    })
  })

  context('Terms of Service Page', () => {
    beforeEach(() => {
      cy.visit('/terms', { failOnStatusCode: false })
    })

    it('should load the Terms of Service page', () => {
      cy.url().should('include', '/terms')
    })

    it('should display the Terms heading', () => {
      cy.contains(/terms/i).should('be.visible')
    })

    it('should have meaningful text content', () => {
      cy.get('p').should('have.length.gte', 1)
    })
  })

  context('Disclaimer Page', () => {
    beforeEach(() => {
      cy.visit('/disclaimer', { failOnStatusCode: false })
    })

    it('should load the Disclaimer page', () => {
      cy.url().should('include', '/disclaimer')
    })

    it('should display the Disclaimer heading', () => {
      cy.contains(/disclaimer/i).should('be.visible')
    })

    it('should have meaningful text content', () => {
      cy.get('p').should('have.length.gte', 1)
    })
  })
})
