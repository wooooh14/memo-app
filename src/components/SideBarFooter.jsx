function SideBarFooter({ onAddMemo }) {
  return (
    <div className="sidebar-footer">
      <button className="add-button" onClick={onAddMemo}>
        +
      </button>
    </div>
  );
}

export default SideBarFooter;
