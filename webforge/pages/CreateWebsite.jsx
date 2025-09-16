import React from "react";

function dragstartHandler(ev) {
  // store the element id in dataTransfer
  ev.dataTransfer.setData("text/plain", ev.target.id);
  ev.dataTransfer.effectAllowed = "copyMove";
}

function dragoverHandler(ev) {
  ev.preventDefault();
  ev.dataTransfer.dropEffect = "copy";
}

function dropHandler(ev) {
  ev.preventDefault();
  const data = ev.dataTransfer.getData("text/plain");
  const original = document.getElementById(data);

  if (original) {
    // clone deeply
    const clone = original.cloneNode(true);
    // give a unique id
    clone.id = `${data}-${Date.now()}`;
    // make the clone draggable and re-attach the dragstart handler
    clone.draggable = true;
    clone.ondragstart = dragstartHandler;

    ev.target.appendChild(clone);
  }
}

// “delete zone” drag over
function dragOverDelete(ev) {
  ev.preventDefault();
  ev.dataTransfer.dropEffect = "move";
}

// “delete zone” drop handler
function dropDelete(ev) {
  ev.preventDefault();
  const data = ev.dataTransfer.getData("text/plain");
  const elementToDelete = document.getElementById(data);
  if (elementToDelete && elementToDelete.parentNode !== null) {
    elementToDelete.remove();
  }
}

const CreateWebsite = () => {
  return (
    <div className="flex gap-4">
      {/* Drop zone (copies) */}
      <div
        className="border-1 border-purple-300 border-dashed p-4 my-4 w-1/2 "
        onDrop={dropHandler}
        onDragOver={dragoverHandler}
      >
        <p className="text-lg font-light text-gray-600 border-b border-purple-300 border-dashed pb-2 mb-4">
          Drag and drop components here
        </p>
      </div>

      {/* Components + delete zone */}
      <div
        className="border p-4 my-4 w-1/2 flex flex-col gap-4 [&>div]:border-1 [&>div]:border-amber-300 [&>div]:border-dashed"
        onDrop={dropDelete}
        onDragOver={dragOverDelete}
      >
        <p className="text-lg font-light text-gray-600">
          Components (drag back here to delete)
        </p>
        <div
          draggable="true"
          className="p-4"
          style={{ cursor: "grab" }}
          id="component1"
          onDragStart={dragstartHandler}
        >
          <h1 className="text-2xl font-bold mb-2">This is a heading</h1>
          <p className="text-gray-700 m-0">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta amet
            perferendis adipisci? In optio, delectus recusandae eum quasi modi
            qui ullam alias vel repudiandae, iure magni velit quia libero
            aspernatur.
          </p>
        </div>

        <div
          draggable="true"
          className="p-4"
          style={{ cursor: "grab" }}
          id="component2"
          onDragStart={dragstartHandler}
        >
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Click Me
          </button>
        </div>

        <div
          draggable="true"
          className="p-4"
          style={{ cursor: "grab" }}
          id="component3"
          onDragStart={dragstartHandler}
        >
          <img
            src="https://unsplash.com/photos/bTfySKA_WrI/download?force=true&w=640"
            className="mx-auto max-h-64"
            alt="Placeholder"
            draggable="false"
          />
        </div>
      </div>
    </div>
  );
};

export default CreateWebsite;
