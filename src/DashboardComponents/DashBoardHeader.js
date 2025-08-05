import add from "../images/add (4).png"
export function DashBoardHeader({ onAddClicked }) {
    return (
        <div className="dashboardheader d-flex justify-content-end w-100 p-2 position-relative" style={{zIndex:"2"}}>
            <button  title="add new services!"
             onClick={onAddClicked}
              style={{backgroundColor:"white", border:"none"}}>
                <img src={add}
                    style={{
                        width: "42px",
                        height: "42px",
                        cursor: "pointer"
                    }}>
                </img>
            </button>


        </div >
    )

}