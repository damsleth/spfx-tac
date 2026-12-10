import * as React from "react"
import { createRoot, type Root } from "react-dom/client"
import { BaseApplicationCustomizer } from "@microsoft/sp-application-base"
import { TAC } from "./Components/TAC"

export interface ITurboAppCustomizerProperties { }

export default class TurboAppCustomizer extends BaseApplicationCustomizer<ITurboAppCustomizerProperties> {
  private fakePlaceholder: HTMLElement | null | undefined
  private root: Root | undefined

  public onInit(): Promise<void> {
    try {
      console.group("React-TAC onInit()")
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

  protected onDispose(): void {
    this.root?.unmount()
    this.root = undefined
  }

  private renderPlaceHolders(): void {
    console.group("React-TAC renderPlaceHolders()")
    const placeholder = this.getFakePlaceholder(".StandaloneList-header")
    if (placeholder) {
      console.log(`Rendering Turbo into placeholder with id: ${placeholder.id}`)
      // One root per placeholder node; SharePoint can replace the header on navigation.
      if (!this.root || placeholder !== this.fakePlaceholder) {
        this.root?.unmount()
        this.root = createRoot(placeholder)
      }
      this.fakePlaceholder = placeholder
      this.root.render(React.createElement(TAC))
    }
    else {
      console.log("FakePlaceholder not found")
    }
    console.groupEnd()
  }

  // We deliberately bypass SPFx's Top/Bottom placeholder model and manage our
  // own element under the standalone-list header, so we return the DOM node
  // directly rather than wrapping it in a PlaceholderContent.
  private getFakePlaceholder(query: string): HTMLElement | null {
    console.log(`Trying to retrieve placeholder with query: ${query}`)
    const placeholderContainer = document.querySelector(query)
    if (!placeholderContainer) {
      console.log(`Placeholder with query: '${query}' not found`)
      return null
    }
    // changedEvent fires repeatedly during navigation. Reuse the placeholder
    // if we already created it, otherwise every event appends a duplicate div
    // (with a duplicate id) and re-renders into a fresh node.
    let placeholder = placeholderContainer.querySelector<HTMLDivElement>("#FakePlaceholder")
    if (!placeholder) {
      placeholder = document.createElement("div")
      placeholder.setAttribute("data-portal-placeholder", "true")
      placeholder.setAttribute("data-portal-placeholder-name", "Fake")
      placeholder.id = "FakePlaceholder"
      placeholder.style.width = "100%"
      placeholderContainer.appendChild(placeholder)
    }
    return placeholder
  }
}
