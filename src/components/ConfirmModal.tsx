interface ConfirmModalProps {
  isOpen?: boolean;
  title?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

function ConfirmModal({
  isOpen = false,
  title = '确认操作',
  message = '确定要执行此操作吗？',
  confirmLabel = '确认',
  cancelLabel = '取消',
  onConfirm = () => {},
  onCancel = () => {},
}: ConfirmModalProps) {
  return (
    <div
      data-cmp="ConfirmModal"
      className={`fixed inset-0 z-50 flex items-center justify-center ${isOpen ? '' : 'hidden'}`}
    >
      <div className="absolute inset-0 bg-black/50" onClick={onCancel} />
      
      <div className="relative bg-card rounded-xl shadow-custom p-6 max-w-md w-full mx-4">
        <h3 className="text-xl font-display font-bold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground mb-6">{message}</p>
        
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-border rounded-lg text-muted-foreground hover:bg-muted transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:opacity-90 transition-opacity"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
