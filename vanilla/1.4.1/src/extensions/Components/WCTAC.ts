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
    this.innerHTML = `<h1 class=${styles.wcTac}>Hello Vanilla-TAC.</h1>`
  }

  public disconnectedCallback() {
    // Called when the element is removed from the DOM
    // log remove
    console.log(`WcTac removed from DOM`)
  }

  public adoptedCallback() {
    // Called when the element is moved to a new page
    // log move
    console.log(`WcTac moved to new page`)
  }

  // Called when an observed attribute has been added, removed, updated, or replaced
  public attributeChangedCallback(name: string, _oldValue: string, newValue: string) {
    if (name === 'data') {
      this.shadowRoot.querySelector('div').dataset.data = newValue
    } else if (name === 'title') {
      this.shadowRoot.querySelector('div').title = newValue
    }
    // log changes
    console.log(`Attribute: ${name} changed to ${newValue}`)
  }

}

customElements.define('wc-tac', WcTac)

