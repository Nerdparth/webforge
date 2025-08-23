import { useState } from "react";
import ModalComponent from "./ModalComponent";


const CanvasCards = ({ type, description }) => {
    const [modalShow, setModalShow] = useState(false);
  return (
    <>
    <button onClick={() => {setModalShow(true)}} style={{border:"none", backgroundColor:"transparent", textAlign:"start"}}>
    <div className="card mb-2" style={{width: "18rem"}}>
  <div className="card-body">
    <h5 className="card-title">{type}</h5>
    <h6 className="card-subtitle mb-2 text-body-secondary lead" style={{fontSize:15}}>{description}</h6>
  </div>
</div>
</button>

<ModalComponent 
type = {type}
show={modalShow}
        onHide={() => setModalShow(false)}  />

</>
  )
}

export default CanvasCards