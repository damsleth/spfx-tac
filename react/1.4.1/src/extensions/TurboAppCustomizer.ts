import * as React from "react"
import * as ReactDom from "react-dom"
import { BaseApplicationCustomizer, PlaceholderContent, PlaceholderName } from "@microsoft/sp-application-base"
import { TAC } from "./Components/TAC"

export interface ITurboAppCustomizerProperties { }

export default class TurboAppCustomizer extends BaseApplicationCustomizer<ITurboAppCustomizerProperties> {
  private fakePlaceholder: PlaceholderContent | undefined

  public onInit(): Promise<void> {
    console.group("React-TAC onInit()")
    try { this.context.placeholderProvider.changedEvent.add(this, this.renderPlaceHolders) }
    catch (e) { console.log(e) }
    finally {
      console.groupEnd()
      return Promise.resolve()
    }
  }

  private renderPlaceHolders(): void {
    console.group("React-TAC renderPlaceHolders()")
    this.fakePlaceholder = this.getFakePlaceholder(".StandaloneList-header")
    if (this.fakePlaceholder) {
      if (this.fakePlaceholder.domElement) {
        console.log(`Rendering Turbo into placeholder with id: ${this.fakePlaceholder.domElement.id}`)
        const element: React.ReactElement<{}> = React.createElement(TAC, {})
        ReactDom.render(element, this.fakePlaceholder.domElement)
      }
    }
    else {
      console.log("FakePlaceholder not found")
    }
    console.groupEnd()
  }

  private getFakePlaceholder(query: string): PlaceholderContent | null {
    console.log(`Trying to retrieve placeholder with query: ${query}`)
    const placeholderContainer = document.querySelector(query)
    if (!placeholderContainer) {
      console.log(`Placeholder with query: '${query}' not found`)
      return null
    }
    // changedEvent fires repeatedly during navigation. Reuse the placeholder
    // if we already created it, otherwise every event appends a duplicate div
    // (with a duplicate id) and re-renders into a fresh node.
    let placeholder = placeholderContainer.querySelector("#FakePlaceholder") as HTMLDivElement
    if (!placeholder) {
      placeholder = document.createElement("div")
      placeholder.setAttribute("data-portal-placeholder", "true")
      placeholder.setAttribute("data-portal-placeholder-name", "Fake")
      placeholder.id = "FakePlaceholder"
      placeholder.style.width = "100%"
      placeholderContainer.appendChild(placeholder)
    }
    return new PlaceholderContent({
      domElement: placeholder,
      // "Fake" is not a real PlaceholderName (only Top/Bottom exist); we
      // deliberately bypass SPFx's placeholder model and manage this node
      // ourselves, so the enum lookup being undefined is intentional.
      placeholder: PlaceholderName["Fake"],
      sequence: 1
    })
  }
}
