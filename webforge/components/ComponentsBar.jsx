import React from 'react'
import CanvasCards from './CanvasCards'

const ComponentsBar = () => {
  return (
    <div style={{width:320}} className="offcanvas show offcanvas-end" data-bs-scroll="true" data-bs-backdrop="false" tabindex="-1" id="offcanvasScrolling" aria-labelledby="offcanvasScrollingLabel">
  <div className="offcanvas-header">
    <h5 className="offcanvas-title" id="offcanvasScrollingLabel">Components</h5>
  </div>
  <div className="offcanvas-body" style={{overflowX:"hidden"}}>
   <CanvasCards type="Navbar" description="Navigation headers" />
   <CanvasCards type="Card" description="Content Containers" />
   <CanvasCards type="Navbar" description="Navigation headers" />

    
  </div>
</div>
  )
}

export default ComponentsBar