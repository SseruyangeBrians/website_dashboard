import { createSignal } from "solid-js";

interface UploadBoxProps {
  id: string;
  label?: string;
  onUpload?: (file: File) => void;
}

export default function UploadBox(props: UploadBoxProps) {
  const [fileName, setFileName] = createSignal("");
  const [preview, setPreview] = createSignal("");

  const handleUpload = (e: Event) => {
    const target = e.target as HTMLInputElement;
    const file = target.files?.[0];
    if (!file) return;

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    props.onUpload?.(file);
  };

  return (
    <div class="w-full">
      <label
        for={props.id}
        class="cursor-pointer w-full h-40 border border-gray-300 rounded-xl flex flex-col items-center justify-center hover:bg-gray-100 transition"
    >

        {preview() ? (
          <img src={preview()} alt="uploaded" class="h-24 object-contain" />
        ) : (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-8 w-8 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5-5m0 0l5 5m-5-5v12"
              />
            </svg>
            <p class="mt-2 text-secondary">{props.label || "Add Logo"}</p>
          </>
        )}
      </label>

      <input
        id={props.id}
        type="file"
        accept="image/*"
        class="hidden"
        onChange={handleUpload}
      />

      {fileName() && (
        <p class="mt-2 text-sm text-gray-500 text-center">{fileName()}</p>
      )}
    </div>
  );
}
