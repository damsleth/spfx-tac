import {
  BaseApplicationCustomizer, PlaceholderContent, PlaceholderName
} from "@microsoft/sp-application-base"
import { WcTac } from './Components/WCTAC'
import { override } from "@microsoft/decorators"

export interface ITACProperties { }

export default class TurboAppCustomizer extends BaseApplicationCustomizer<ITACProperties> {
  private customPlaceholder: PlaceholderContent | null | undefined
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
      return Promise.resolve<void>(undefined)
    }
  }

  // Renderer
  // Checks for existing placeholdercontainer and renders the placeholder if it exists
  // if the placeholder already exists, it will not be rendered again, but the existing one will be used
  private renderPlaceHolders(): void {
    
    console.group("TAC-Vanilla renderPlaceHolders()")

    this.customPlaceholder = this.getCustomPlaceholder(this.customPlaceholderName)
    
    if (this.customPlaceholder) {
      // We're agnostic to whether this is a new or existing placeholder
      console.log(`CustomPlaceholder '${this.customPlaceholderName}' found`)
      
      if (this.customPlaceholder.domElement) {
        console.log(`Rendering TAC-Vanilla placeholder with id: ${this.customPlaceholder.domElement.id}`)
        const wcTac = new WcTac()
        wcTac.id = "WcTac"
        this.customPlaceholder.domElement.appendChild(wcTac)
      }
    }
    else {
      console.log(`CustomPlaceholder'${this.customPlaceholderName}' not found`)
    }
    console.groupEnd()
  }

  private getCustomPlaceholder(query: string): PlaceholderContent | null {

    console.log(`Trying to retrieve placeholder with query: ${query}`)
    
    const placeholderContainer = document.querySelector(query)
    const placeholderId = "CustomPlaceholder"
    
    if (placeholderContainer) {
      
      // Check if placeholder already exists
      const existingPlaceholder = placeholderContainer.querySelector(`#${placeholderId}`)
      if (existingPlaceholder) {
        console.log(`Placeholder with query: '${query}' already exists`)
        return new PlaceholderContent(
          //@ts-ignore
          {
            domElement: existingPlaceholder as HTMLDivElement,
            //@ts-ignore
            placeholder: PlaceholderName["Custom"],
            sequence: 1
          })
      } else {
      const placeholder = document.createElement("div")
      // placeholder.setAttribute("data-portal-placeholder", "true")
      // placeholder.setAttribute("data-portal-placeholder-name", "Custom")
      placeholder.id = "CustomPlaceholder"
      placeholder.style.width = "100%"
      placeholderContainer.appendChild(placeholder)
      return new PlaceholderContent(
        //@ts-ignore
        {
          domElement: placeholder,
          //@ts-ignore
          placeholder: PlaceholderName["Custom"],
          sequence: 1
        })
      }
    } else {
      // changedEvent can fire on pages/timings where the site header isn't
      // mounted. Return null (renderPlaceHolders guards for it) rather than
      // throwing an unhandled error on every such event.
      console.log(`Placeholder with query: '${query}' not found`)
      return null
    }
  }
}
