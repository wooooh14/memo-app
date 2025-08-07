import { useState, useEffect } from "react";
import MemoContainer from "./components/MemoContainer";
import SideBar from "./components/SideBar";
import "./App.css";

export default function App() {
  const [memos, setMemos] = useState(() => {
    const savedMemos = localStorage.getItem("memos");
    return savedMemos
      ? JSON.parse(savedMemos)
      : [
          {
            title: "memo 1",
            content: "memo 1 content",
            createAt: Date.now(),
            updateAt: Date.now(),
          },
        ];
  });

  const [selectedMemo, setSelectedMemo] = useState(0);

  useEffect(() => {
    localStorage.setItem("memos", JSON.stringify(memos));
  }, [memos]);

  const handleAddMemo = () => {
    const newMemo = {
      title: "Untitled",
      content: "",
      createAt: Date.now(),
      updateAt: Date.now(),
    };

    const updateMemos = [newMemo, ...memos];
    setMemos(updateMemos);
    setSelectedMemo(0);
  };

  const handleMemoChange = (newMemo) => {
    const updatedMemos = [...memos];
    updatedMemos[selectedMemo] = newMemo;
    setMemos(updatedMemos);
  };

  const handleDeleteMemo = (deleteMemo) => {
    const newMemos = memos.filter((_, i) => i !== deleteMemo);
    setMemos(newMemos);

    if (selectedMemo === deleteMemo) {
      setSelectedMemo(0);
    } else if (selectedMemo > deleteMemo) {
      setSelectedMemo(selectedMemo - 1);
    }
  };

  return (
    <div className="app">
      <SideBar
        memos={memos}
        selectedMemo={selectedMemo}
        setSelectedMemo={setSelectedMemo}
        onAddMemo={handleAddMemo}
        onDeleteMemo={handleDeleteMemo}
      />
      <MemoContainer
        memo={memos[selectedMemo]}
        onMemoChange={handleMemoChange}
      />
    </div>
  );
}
