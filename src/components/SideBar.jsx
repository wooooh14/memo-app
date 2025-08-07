import MemoList from "./MemoList";
import SideBarFooter from "./SideBarFooter";
import SideBarHeader from "./SidebarHeader";

function SideBar({ memos, setSelectedMemo, onAddMemo, onDeleteMemo }) {
  return (
    <div className="sidebar">
      <SideBarHeader />
      <MemoList
        memos={memos}
        setSelectedMemo={setSelectedMemo}
        onDeleteMemo={onDeleteMemo}
      />
      <SideBarFooter onAddMemo={onAddMemo} />
    </div>
  );
}

export default SideBar;
