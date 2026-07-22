import"./index.css"
import Button from "../UI/button"
import type { FunctionProp } from "../../types";
const BeforeFooter = ({func}: FunctionProp) => {
    return (
        <>
            <div className="footer h-76 flex flex-col items-center text-center justify-center gap-8 ">
                <h2 className="text-4xl font-bold text-text-secondary"> "Amateurs hack systems, professionals hack people."</h2>
                <p>95% of cybersecurity breaches are caused by human error. We exist to fix the 95%.</p>
               <Button  type={"button"} text="Request  A  Demo" onClick={func} />
            </div>
        </>
    )
}

export default BeforeFooter