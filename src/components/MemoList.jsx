import MemoItem from "./MemoItem";

function MemoList({ memos, selectedMemo, setSelectedMemo, onDeleteMemo }) {
  return (
    <div className="memo-list">
      {memos.map((memo, index) => (
        <MemoItem
          key={index}
          memo={memo}
          isSelected={selectedMemo === index}
          setSelectedMemo={() => setSelectedMemo(index)}
          onDeleteMemo={() => onDeleteMemo(index)}
        />
      ))}
    </div>
  );
}

export default MemoList;
