import { uploadTaskFile } from "../services/api";

const TaskAttachments = ({ task, onUpdate }) => {
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    await uploadTaskFile(task._id, formData);
    onUpdate();
  };

  return (
    <div className="mt-4">
      <h4 className="font-semibold mb-2">Attachments</h4>

      <input type="file" onChange={handleUpload} />

      <ul className="mt-2 list-disc ml-5">
        {task.attachments?.map((a, i) => (
          <li key={i}>
            <a
              href={a.url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              {a.filename}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskAttachments;
