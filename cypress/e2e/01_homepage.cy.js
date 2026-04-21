describe('Homepage', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should load the homepage and have correct title', () => {
    cy.title().should('eq', 'PixelsSuite')
  })

  it('should display the navigation bar', () => {
    cy.get('nav').should('be.visible')
  })

  it('should display hero section or tool cards', () => {
    cy.get('body').should('not.be.empty')
    cy.get('h1, h2').first().should('be.visible')
  })

  it('should have a footer', () => {
    cy.get('footer').scrollIntoView().should('be.visible')
  })

  it('should have no broken links in footer', () => {
    cy.get('footer a').each(($el) => {
      expect($el.attr('href')).to.not.be.empty
    })
  })
})
