import React from "react";
import useMagic from "./hooks/useMagic";

function App() {
  const {
    open,
    setOpen,
    handleSubmit,
    tits,
    setTits,
    setDesx,
    desx,
    allData,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDragStart,
    handleDrop,
    handleDelete,
  } = useMagic();

  return (
    <div className="container">
      {open && (
        <div className="layer">
          <button onClick={() => setOpen(false)} className="cancel">
            x
          </button>
          <form action="" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Title"
              value={tits}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setTits(e.target.value)
              }
            />
            <textarea
              name=""
              id=""
              placeholder="Description"
              value={desx}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setDesx(e.target.value)
              }
            ></textarea>
            <button type="submit">Create</button>
          </form>
        </div>
      )}

      <header>
        <h3>hope.studio</h3>
        <button onClick={() => setOpen(true)}>Create new</button>
      </header>

      <div className="drag-main">
        {allData &&
          allData.map((datas) => (
            <div key={datas.name} id={datas.name} className="drag-container">
              <div className="drag-container-header">
                <p>{datas.name} :</p>
                <p>{datas.data.length}</p>
              </div>

              <div
                className="drag-items"
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                {datas.data?.map((item) => (
                  <div
                    draggable="true"
                    key={item.id}
                    id={item.id}
                    onDragStart={handleDragStart}
                    className="drag-item"
                  >
                    <h3 className="title">{item.title}</h3>
                    <p className="desc">{item.desc}</p>
                    <button onClick={() => handleDelete(item.id)}>
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;
