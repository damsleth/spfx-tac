import * as React from "react"
import styles from "./TAC.module.scss"

interface ITACProps {
  webUrl?: string
  docSetProps?: string[]
}

interface ITACState {
  isError: boolean
  isLoading: boolean
  docsetData?: {}
}

export class TAC extends React.Component<ITACProps, ITACState> {

  constructor(props: ITACProps) {
    super(props)
    this.state = {
      isError: false,
      isLoading: true,
      docsetData: {}
    }
    if (!props.docSetProps) {
      // set props in some kind of config ui
      props.docSetProps = [
        // "Modified",
        // "ContentTypeId",
        // "ContentType",
        // "Author",
        // "Editor",
        // "Created",
        // "ID",
        // "FileDirRef",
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
    }
  }

  public componentDidMount(): void {
    if (!this.shouldRenderDocsetData()) {
      this.setState({ isLoading: false })
      return
    }
    try {
      this.fetchTurbo().then(data => this.setState({ docsetData: data, isLoading: false }))
    } catch (e) {
      console.log("Error in Turbo")
      console.log(e)
      this.setState({ isError: true, isLoading: false })
    }
    this.setState({ isLoading: false })
  }

  public renderDocsetdata(): JSX.Element {
    return (
      <div className={styles.docsetData}>
        {Object.keys(this.state.docsetData).map((propKey: any) => (
          <div key={propKey} className={styles.docsetDataItem}>
            <div className={styles.docsetDataKey}>{propKey}</div>
            <div className={styles.docsetDataValue}>{this.state.docsetData[propKey]}</div>
          </div>
        ))}
      </div>
    )
  }

  public render(): JSX.Element {
    if (!this.state.isLoading && !this.state.isError && this.state.docsetData) {
      return this.renderDocsetdata()
    }
    else if (this.state.isError) {
      return <div className="docset-data">ERROR</div>
    }
    else {
      return <div className="docset-data">Loading...</div>
    }
  }

  public shouldRenderDocsetData() {
    return !!(
      location.pathname.toLowerCase().indexOf(`docsethomepage.aspx`) > -1 &&
      location.search.toLowerCase().indexOf(`id=`) > -1
    )
  }

  public async fetchTurbo(): Promise<any> {
    if (!this.shouldRenderDocsetData()) { return null }
    try {
      const dsProps = this.getDocSetPropsFromUrl()
      const data = await fetch(`${dsProps.relativeUrl}/_api/web/lists('${dsProps.ListId}')/items(${dsProps.itemId})/fieldvaluesastext`, {
        headers: { "credentials": "include", "accept": "application/json;odata=nometadata" }
      }).then(r => r.json().then(d => d))
      const docSetData = this.pruneTurbo(data)
      return docSetData
    } catch (e) {
      console.log("Error in fetchTurbo")
      console.log(e); this.setState({ isError: true }); return null
    }
  }

  public pruneTurbo(data: { Key: string }): any {
    const docSetData = {}
    this.props.docSetProps.forEach(prop => {
      if (data[prop]) { docSetData[prop] = data[prop] }
    })
    return docSetData
  }

  public getDocSetPropsFromUrl() {
    const urlParams = new URLSearchParams(location.search)
    const rootFolder = urlParams.get("RootFolder")
    const docSetProps = {
      itemId: urlParams.get("ID"),
      FolderCTID: urlParams.get("FolderCTID"),
      ListId: urlParams.get("List"),
      RootFolder: rootFolder,
      RecSrc: urlParams.get("RecSrc"),
      viewid: urlParams.get("View"),
      relativeUrl: rootFolder && rootFolder.split("/").slice(0, 3).join("/")
    }
    return docSetProps
  }
}


