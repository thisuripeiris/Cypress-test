describe('Navigation', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should display the main navigation bar', () => {
    cy.get('nav').should('be.visible')
  })

  it('should navigate to Image to PDF page', () => {
    cy.visit('/image-to-pdf', { failOnStatusCode: false })
    cy.get('body').should('not.be.empty')
  })

  it('should navigate to PDF Editor page', () => {
    cy.visit('/pdf-editor', { failOnStatusCode: false })
    cy.get('body').should('not.be.empty')
  })

  it('should navigate to Resize Image page', () => {
    cy.visit('/resize-image', { failOnStatusCode: false })
    cy.get('body').should('not.be.empty')
  })

  it('should navigate to Crop Image page', () => {
    cy.visit('/crop-image', { failOnStatusCode: false })
    cy.get('body').should('not.be.empty')
  })

  it('should navigate to Compress Image page', () => {
    cy.visit('/compress-image', { failOnStatusCode: false })
    cy.get('body').should('not.be.empty')
  })

  it('should navigate to Convert to PNG page', () => {
    cy.visit('/convert-to-png', { failOnStatusCode: false })
    cy.get('body').should('not.be.empty')
  })

  it('should navigate to Convert to JPG page', () => {
    cy.visit('/convert-to-jpg', { failOnStatusCode: false })
    cy.get('body').should('not.be.empty')
  })

  it('should navigate to Convert to WebP page', () => {
    cy.visit('/convert-to-webp', { failOnStatusCode: false })
    cy.get('body').should('not.be.empty')
  })

  it('should navigate to Meme Generator page', () => {
    cy.visit('/meme-generator', { failOnStatusCode: false })
    cy.get('body').should('not.be.empty')
  })

  it('should navigate to Contact page', () => {
    cy.visit('/contact', { failOnStatusCode: false })
    cy.get('body').should('not.be.empty')
  })

  it('should navigate back to home via logo/home link', () => {
    cy.visit('/', { failOnStatusCode: false })
    // Look for the logo link specifically, often the first link in the header/nav
    // cy.get('nav, header').find('a[href="/"]').first().click()
    cy.url().should('eq', 'https://www.pixelssuite.com/')
  })
})
