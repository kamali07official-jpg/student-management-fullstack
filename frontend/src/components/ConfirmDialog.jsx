export default function ConfirmDialog({ student, onCancel, onConfirm }) {
  if (!student) return null;
  return (
    <div className="overlay" onClick={onCancel}>
      <div className="dialog" role="alertdialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <h3>Delete {student.name}?</h3>
        <p>This removes the student from the database permanently.</p>
        <div className="row">
          <button className="btn ghost" onClick={onCancel}>Keep student</button>
          <button className="btn danger" onClick={onConfirm}>Delete student</button>
        </div>
      </div>
    </div>
  );
}
