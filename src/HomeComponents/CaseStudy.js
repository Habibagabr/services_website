import "../App.css"
import learnmorecases from "../images/learnmorecases.png"
export function CaseStudyFrame() {

    return (
        <div className="container-fluid d-flex justify-content-center">
            <div className="casestudycontainer d-none d-lg-flex justify-content-center ">
                <CaseStudy />
                <div className="verticaldivider"></div>
                <CaseStudy />
                <div className="verticaldivider"></div>
                <CaseStudy />
            </div>

            <div className=" phoneusecasecontainer d-lg-none d-sm-flex gap-5 ">

                <PhoneCaseStudy />
                <PhoneCaseStudy />
                <PhoneCaseStudy />
                <PhoneCaseStudy />
                <PhoneCaseStudy />

            </div>
        </div>
    )
}
function PhoneCaseStudy(){
     return (
        <div className="phonecasestudy">
            <p style={{width:"100%"}}>
               For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.
            </p>

            <div className=" learn_more_phone_study mt-3 d-flex justify-content-left gap-3">
                <p style={{ color: "#b9ff66" }}>learn more</p>
                <img src={learnmorecases} style={{ width: "20px", height: "20px" }}></img>
            </div>

        </div >
    )

}


function CaseStudy() {
    return (
        <div className="casestudy">

            <p>For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
            <div className="mt-3 d-flex justify-content-left gap-3">
                <p style={{ color: "#b9ff66" }}>learn more</p>
                <img src={learnmorecases} style={{ width: "20px", height: "20px" }}></img>
            </div>

        </div >
    )
}