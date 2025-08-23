import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { useGetNavbars } from '../hooks/navbarsGetter';
import { useEffect } from 'react';

const ModalComponent = (props) => {
  const { data, fetchComponents } = useGetNavbars()
  
  useEffect(() => {
    fetchComponents(props.type)
  }, [props.type])

  return (
    
      <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          {props.type}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {data?.map((available) => (<button>{available.name}</button>))}
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={props.onHide}>Save</Button>
      </Modal.Footer>
    </Modal>
  )
}

export default ModalComponent