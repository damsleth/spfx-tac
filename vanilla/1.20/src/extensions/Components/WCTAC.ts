import styles from './WCTAC.module.scss'

// WebComponent-TAC — a minimal custom element demonstrating the lifecycle
// callbacks. Renders into the light DOM on purpose: SPFx CSS-module styles are
// injected into the document <head> and do not cross a shadow-DOM boundary, so
// a shadow root would leave the content unstyled.
export class WcTac extends HTMLElement {
  // attributeChangedCallback only fires for attributes declared here; without
  // this the data/title handling below is dead code.
  public static get observedAttributes(): string[] {
    return ['data', 'title']
  }

  public connectedCallback(): void {
    // Called when the element is added to the DOM
    console.log('WcTac added to DOM')
    if (this.querySelector('h1')) { return } // guard against duplicate renders
    const h1 = document.createElement('h1')
    h1.className = styles.wcTac
    h1.textContent = 'Hello Vanilla-TAC.'
    this.appendChild(h1)
  }

  public disconnectedCallback(): void {
    // Called when the element is removed from the DOM
    console.log('WcTac removed from DOM')
    this.innerHTML = ''
  }

  public adoptedCallback(): void {
    // Called when the element is moved to a new page
    console.log('WcTac moved to new page')
  }

  // Called when an observed attribute has been added, removed, updated, or replaced
  public attributeChangedCallback(name: string, _oldValue: string, newValue: string): void {
    if (name === 'data') {
      this.dataset.data = newValue
    } else if (name === 'title') {
      this.title = newValue
    }
    console.log(`Attribute: ${name} changed to ${newValue}`)
  }
}

// Guard against "already defined" if the bundle is evaluated more than once.
if (!customElements.get('wc-tac')) {
  customElements.define('wc-tac', WcTac)
}
