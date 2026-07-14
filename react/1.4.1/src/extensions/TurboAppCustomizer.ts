import * as React from "react"
import * as ReactDom from "react-dom"
import { BaseApplicationCustomizer } from "@microsoft/sp-application-base"
import { TAC } from "./Components/TAC"

export interface ITurboAppCustomizerProperties { }

export default class TurboAppCustomizer extends BaseApplicationCustomizer<ITurboAppCustomizerProperties> {
  private fakePlaceholder: HTMLElement | null | undefined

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
    // Pair ReactDom.render with an unmount so the component tree is torn down
    // when the extension is disposed.
    if (this.fakePlaceholder) {
      ReactDom.unmountComponentAtNode(this.fakePlaceholder)
    }
  }

  private renderPlaceHolders(): void {
    console.group("React-TAC renderPlaceHolders()")
    this.fakePlaceholder = this.getFakePlaceholder(".StandaloneList-header")
    if (this.fakePlaceholder) {
      console.log(`Rendering Turbo into placeholder with id: ${this.fakePlaceholder.id}`)
      const element = React.createElement(TAC)
      ReactDom.render(element, this.fakePlaceholder)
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
    // Cast rather than use the generic querySelector overload (the SPFx 1.4
    // TypeScript version constrains that generic to tag-name literals).
    let placeholder = placeholderContainer.querySelector("#FakePlaceholder") as HTMLDivElement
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
