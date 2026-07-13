import styles from './WCTAC.module.scss'

// WebComponent-TAC
// it's kinda verbose but it's a good example of how to use the callbacks
export class WcTac extends HTMLElement {
  constructor() {
    super()
    const shadow = this.attachShadow({ mode: 'open' })
    const div = document.createElement('div')
    shadow.appendChild(div)
  }

  public connectedCallback() {
    // Called when the element is added to the DOM
    // log add
    console.log(`WcTac added to DOM`)

    // Check if the <h1> element already exists
    const existingH1 = this.shadowRoot?.querySelector('h1')
    if (existingH1) {
      console.log('Existing <h1> found:', existingH1)
    } else {
      const h1 = document.createElement('h1')
      h1.className = styles.wcTac
      h1.textContent = 'Hello Vanilla-TAC.'
      this.shadowRoot?.appendChild(h1)
      console.log('New <h1> added:', h1)
    }
  }

  public disconnectedCallback() {
    // Called when the element is removed from the DOM
    // log remove
    console.log(`WcTac removed from DOM`)

    // Clear the Shadow DOM
    const shadowRoot = this.shadowRoot
    if (!shadowRoot) {
      console.log('shadowRoot not found')
      return
    }
    while (shadowRoot.firstChild) {
      console.log('Removing child:', shadowRoot.firstChild)
      shadowRoot.removeChild(shadowRoot.firstChild)
    }
  }

  public adoptedCallback() {
    // Called when the element is moved to a new page
    // log move
    console.log(`WcTac moved to new page`)
  }

  // Called when an observed attribute has been added, removed, updated, or replaced
  public attributeChangedCallback(name: string, _oldValue: string, newValue: string) {
    const rootNode = this?.shadowRoot?.querySelector('div')
    if (!rootNode) {
      console.log('rootNode not found')
      return
    }
    if (name === 'data') {
      rootNode.dataset.data = newValue
    } else if (name === 'title') {
      rootNode.title = newValue
    }
    // log changes
    console.log(`Attribute: ${name} changed to ${newValue}`)
  }
}

customElements.define('wc-tac', WcTac)