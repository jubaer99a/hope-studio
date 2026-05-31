import React, { useCallback, useEffect, useRef, useState } from "react";

const useMagic = () => {
  const getAllData = localStorage.getItem("allData");
  const bal: {
    name: string;
    data: {
      title: string;
      desc: string;
      id: string;
    }[];
  }[] = getAllData
    ? JSON.parse(getAllData)
    : [
        {
          name: "todo",
          length: 0,
          data: [],
        },
        {
          name: "progress",
          length: 0,
          data: [],
        },
        {
          name: "done",
          length: 0,
          data: [],
        },
      ];

  const dragItem = useRef<HTMLDivElement | null>(null);
  const [allData, setAllData] = useState(bal);
  const [open, setOpen] = useState(false);
  const [tits, setTits] = useState("");
  const [desx, setDesx] = useState("");

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    const target = e.target as HTMLDivElement;
    if (target.classList.contains("drag-items")) {
      target.classList.add("drag-enter");
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    const target = e.target as HTMLDivElement;
    if (target.classList.contains("drag-items")) {
      target.classList.remove("drag-enter");
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const getData = JSON.parse(e.dataTransfer.getData("data"));
    if (target.classList.contains("drag-items")) {
      if (dragItem.current) {
        const parent = target.closest(".drag-container") as HTMLDivElement;
        const prevParent = dragItem.current.closest(
          ".drag-container",
        ) as HTMLDivElement;
        if (target.contains(dragItem.current)) {
          target.classList.add("red-alert");
          setTimeout(() => {
            target.classList.remove("red-alert");
          }, 500);
        }
        if (parent && prevParent) {
          const pId = parent.id;
          console.log(parent && prevParent);

          if (pId !== prevParent.id) {
            setAllData((p) =>
              p.map((val) =>
                val.name === pId
                  ? { ...val, data: [...val.data, getData] }
                  : val,
              ),
            );
            setAllData((p) =>
              p.map((val) =>
                val.name === prevParent.id
                  ? {
                      ...val,
                      data: val.data.filter((bal) => bal.id !== getData.id),
                    }
                  : val,
              ),
            );
          }

          target.classList.remove("drag-enter");
        }
      }
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const handleDragStart = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    dragItem.current = target;

    const h3tag = dragItem.current.querySelector(".title")?.innerHTML as string;
    const ptag = dragItem.current.querySelector(".desc")?.innerHTML as string;
    const id = dragItem.current.id as string;
    const genData = {
      title: h3tag,
      desc: ptag,
      id,
    };
    e.dataTransfer.setData("data", JSON.stringify(genData));
  }, []);

  useEffect(() => {
    console.log(allData);
    localStorage.setItem("allData", JSON.stringify(allData));
  }, [allData]);

  const handleDelete = useCallback(
    (id: string) => {
      setAllData((p) => {
        return p.map((val) => ({
          ...val,
          data: val.data.filter((p) => p.id !== id),
        }));
      });
    },
    [setAllData],
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      setAllData((p) => {
        return p.map((val) =>
          val.name === "todo"
            ? {
                ...val,
                data: [
                  ...val.data,
                  {
                    title: tits,
                    desc: desx,
                    id: String(Math.random()),
                  },
                ],
              }
            : val,
        );
      });

      setOpen(false);
      setTits("");
      setDesx("");
    },
    [tits, desx],
  );

  return {
    open,
    setOpen,
    handleSubmit,
    tits,
    desx,
    allData,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDragStart,
    handleDrop,
    setTits,
    setDesx,
    handleDelete
  };
};

export default useMagic;
