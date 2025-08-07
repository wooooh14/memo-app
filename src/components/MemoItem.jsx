function MemoItem({ memo, onClick, onDeleteMemo }) {
  return (
    <div className="memo-item" onClick={onClick}>
      {memo.title}
      <button
        className="delete-button"
        onClick={() => {
          onDeleteMemo();
        }}
      >
        X
      </button>
    </div>
  );
}

export default MemoItem;
