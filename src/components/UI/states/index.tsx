import "./index.scss"
interface IState{
    text:string;
    style:string;
}
const State = ({text,style}:IState) => {
  return (
    <>
    <div className={style}>
     {text}
    </div>
    </>
  )
}

export default State