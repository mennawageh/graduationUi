interface TemplatePreviewModalProps {
  open: boolean;
  title: string;
  file: string;
  onClose: () => void;
}

const TemplatePreviewModal = ({
  open,
  title,
  file,
  onClose,
}: TemplatePreviewModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="w-[90%] h-[90vh] rounded-2xl bg-white text-black overflow-hidden">

        {/* Header */}
        <div className="flex justify-between items-center border-b p-4">
          <h2 className="text-xl font-bold">{title}</h2>

          <button onClick={onClose}>
            ✕
          </button>
        </div>


        <iframe
          src={`/htmlPages/${file.split("/").pop()}`}
          className="w-full h-full"
          title={title}
        />

      </div>
    </div>
  );
};

export default TemplatePreviewModal;