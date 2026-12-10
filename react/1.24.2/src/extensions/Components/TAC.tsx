import * as React from "react"
import styles from "./TAC.module.scss"

// Default DocSet field names to surface when the host doesn't supply its own.
// TODO: expose these through the extension's client-side properties instead of
// hard-coding a specific site's schema here.
const DEFAULT_DOCSET_PROPS: string[] = [
  "Ansvarlig_x0020_POL",
  "Avdeling",
  "AssignedTo",
  "DatoRkonferanse",
  "DocumentSetDescription",
  "Ekspederingsstatus",
  "Eier_x0020_departement",
  "FDStatus",
  "Godkjenner",
  "Kommentar_x0020_depr_x00e5_d",
  "Kommentar_x0020_esjef",
  "Kommentar_x0020_pol",
  "L_x00f8_penummer",
  "Merknader_x0020_for_x0020_godkjenning",
  "Mottaker_x0020_avdeling",
  "InternFrist",
  "ParentList",
  "Referanse_x0020_tidligere_x0020_r_x002d_notat",
  "Skal_x0020_vurderes_x0020_av",
  "Svarfrist",
  "Title",
  "Uttalelse",
]

interface ITACProps {
  webUrl?: string
  docSetProps?: string[]
}

interface IDocSetData {
  [key: string]: string
}

// Fields are optional (undefined when the query param is absent) so we avoid
// `null` per the SPFx @rushstack/no-new-null convention.
interface IDocSetUrlProps {
  itemId?: string
  FolderCTID?: string
  ListId?: string
  RootFolder?: string
  RecSrc?: string
  viewid?: string
  relativeUrl?: string
}

interface ITACState {
  isError: boolean
  isLoading: boolean
  docsetData: IDocSetData
}

export class TAC extends React.Component<ITACProps, ITACState> {
  // Resolved once from props; never mutate props directly.
  private readonly docSetProps: string[]

  constructor(props: ITACProps) {
    super(props)
    this.docSetProps = props.docSetProps || DEFAULT_DOCSET_PROPS
    this.state = {
      isError: false,
      isLoading: true,
      docsetData: {}
    }
  }

  public componentDidMount(): void {
    if (!this.shouldRenderDocsetData()) {
      this.setState({ isLoading: false })
      return
    }
    // fetchTurbo is async; errors must be caught on the promise, not with a
    // synchronous try/catch, and isLoading must only flip once it resolves.
    this.fetchTurbo()
      .then(data => this.setState({ docsetData: data || {}, isLoading: false }))
      .catch(e => {
        console.log("Error in Turbo")
        console.log(e)
        this.setState({ isError: true, isLoading: false })
      })
  }

  public renderDocsetdata(): JSX.Element {
    return (
      <div className={styles.docsetData}>
        {Object.keys(this.state.docsetData).map(propKey => (
          <div key={propKey} className={styles.docsetDataItem}>
            <div className={styles.docsetDataKey}>{propKey}</div>
            <div className={styles.docsetDataValue}>{this.state.docsetData[propKey]}</div>
          </div>
        ))}
      </div>
    )
  }

  public render(): JSX.Element {
    if (this.state.isError) {
      return <div className="docset-data">ERROR</div>
    }
    if (this.state.isLoading) {
      return <div className="docset-data">Loading...</div>
    }
    // Only render the grid when we actually have data; on non-DocSet pages
    // docsetData is empty and we render nothing (an empty fragment).
    if (Object.keys(this.state.docsetData).length > 0) {
      return this.renderDocsetdata()
    }
    return <></>
  }

  public shouldRenderDocsetData(): boolean {
    return !!(
      location.pathname.toLowerCase().indexOf("docsethomepage.aspx") > -1 &&
      location.search.toLowerCase().indexOf("id=") > -1
    )
  }

  public async fetchTurbo(): Promise<IDocSetData | undefined> {
    if (!this.shouldRenderDocsetData()) { return undefined }
    const dsProps = this.getDocSetPropsFromUrl()
    const response = await fetch(
      `${dsProps.relativeUrl}/_api/web/lists('${dsProps.ListId}')/items(${dsProps.itemId})/fieldvaluesastext`,
      {
        // `credentials` is a fetch option, not a header, so the SharePoint
        // auth cookies are actually sent with the request.
        credentials: "include",
        headers: { accept: "application/json;odata=nometadata" }
      }
    )
    const data = await response.json()
    return this.pruneTurbo(data)
  }

  public pruneTurbo(data: IDocSetData): IDocSetData {
    const docSetData: IDocSetData = {}
    this.docSetProps.forEach(prop => {
      if (data[prop]) { docSetData[prop] = data[prop] }
    })
    return docSetData
  }

  public getDocSetPropsFromUrl(): IDocSetUrlProps {
    const urlParams = new URLSearchParams(location.search)
    const rootFolder = urlParams.get("RootFolder")
    const listId = urlParams.get("List")
    return {
      itemId: urlParams.get("ID") ?? undefined,
      FolderCTID: urlParams.get("FolderCTID") ?? undefined,
      // The `List` query param is a GUID wrapped in braces (e.g. {abc-...});
      // strip them so the REST lists('<guid>') call resolves.
      ListId: listId ? listId.replace(/[{}]/g, "") : undefined,
      RootFolder: rootFolder ?? undefined,
      RecSrc: urlParams.get("RecSrc") ?? undefined,
      viewid: urlParams.get("View") ?? undefined,
      relativeUrl: rootFolder ? rootFolder.split("/").slice(0, 3).join("/") : undefined
    }
  }
}
