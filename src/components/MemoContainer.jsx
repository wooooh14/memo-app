function MemoContainer({ memo, onMemoChange }) {
  const handleTitleChange = (e) => {
    onMemoChange({
      ...memo,
      title: e.target.value,
      updateAt: Date.now(),
    });
  };

  const handleContentChange = (e) => {
    onMemoChange({
      ...memo,
      content: e.target.value,
      updateAt: Date.now(),
    });
  };

  if (!memo) {
    return (
      <div className="empty-memo">
        <h1>메모가 없습니다.</h1>
        <h2>새로운 메모를 추가해 주세요.</h2>
      </div>
    );
  }

  return (
    <div className="memo-container">
      <input
        className="memo-title"
        value={memo.title}
        onChange={handleTitleChange}
        placeholder="제목을 입력하세요..."
      />
      <textarea
        className="memo-content"
        value={memo.content}
        onChange={handleContentChange}
        placeholder="내용을 입력하세요..."
      />
    </div>
  );
}

export default MemoContainer;
