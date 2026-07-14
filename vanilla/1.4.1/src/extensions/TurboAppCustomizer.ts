import { BaseApplicationCustomizer } from "@microsoft/sp-application-base"
import { WcTac } from './Components/WCTAC'
import { override } from "@microsoft/decorators"

export interface ITACProperties { }

export default class TurboAppCustomizer extends BaseApplicationCustomizer<ITACProperties> {
  private customPlaceholder: HTMLElement | null | undefined
  public customPlaceholderName: string = "#spSiteHeader" // modern sharepoint site header component

  @override
  public onInit(): Promise<void> {
    try {
      // Attach renderer
      console.group("TAC-Vanilla onInit()")
      this.context.placeholderProvider.changedEvent.add(this, this.renderPlaceHolders)
    }
    catch (e) {
      console.log(e)
    }
    finally {
      console.groupEnd()
    }
    return Promise.resolve()
  }

  // Renderer
  // Checks for an existing placeholder container and creates one if it doesn't
  // exist yet. If the placeholder already exists it is reused rather than
  // rendered again.
  private renderPlaceHolders(): void {
    console.group("TAC-Vanilla renderPlaceHolders()")

    this.customPlaceholder = this.getCustomPlaceholder(this.customPlaceholderName)

    if (this.customPlaceholder) {
      // We're agnostic to whether this is a new or existing placeholder
      console.log(`CustomPlaceholder '${this.customPlaceholderName}' found`)
      console.log(`Rendering TAC-Vanilla placeholder with id: ${this.customPlaceholder.id}`)
      const wcTac = new WcTac()
      wcTac.id = "WcTac"
      this.customPlaceholder.appendChild(wcTac)
    }
    else {
      console.log(`CustomPlaceholder '${this.customPlaceholderName}' not found`)
    }
    console.groupEnd()
  }

  // We deliberately bypass SPFx's Top/Bottom placeholder model and manage our
  // own element under the site header, so we return the DOM node directly
  // rather than wrapping it in a PlaceholderContent.
  private getCustomPlaceholder(query: string): HTMLElement | null {
    console.log(`Trying to retrieve placeholder with query: ${query}`)

    const placeholderContainer = document.querySelector(query)
    if (!placeholderContainer) {
      // changedEvent can fire on pages/timings where the site header isn't
      // mounted. Return null (renderPlaceHolders guards for it) rather than
      // throwing an unhandled error on every such event.
      console.log(`Placeholder with query: '${query}' not found`)
      return null
    }

    const placeholderId = "CustomPlaceholder"
    // Reuse the placeholder if we already created it, otherwise append a new one.
    // Cast rather than use the generic querySelector overload (the SPFx 1.4
    // TypeScript version constrains that generic to tag-name literals).
    let placeholder = placeholderContainer.querySelector(`#${placeholderId}`) as HTMLDivElement
    if (placeholder) {
      console.log(`Placeholder with query: '${query}' already exists`)
      return placeholder
    }

    placeholder = document.createElement("div")
    placeholder.id = placeholderId
    placeholder.style.width = "100%"
    placeholderContainer.appendChild(placeholder)
    return placeholder
  }
}
