import { onMount, createEffect } from "solid-js";
import Quill from "quill";
import "quill/dist/quill.snow.css";

interface TextEditorProps {
  label?: string;
  value?: string;
  onChange?: (content: string) => void;
  placeholder?: string;
}

function TextEditor(props: TextEditorProps) {
  let quillEditor: Quill | undefined;
  let editorContainer: HTMLDivElement | undefined;
  let isUpdating = false;

  onMount(() => {
    if (editorContainer) {
      quillEditor = new Quill(editorContainer, {
        theme: "snow",
        placeholder: props.placeholder || "Enter description...",
        modules: {
          toolbar: [
            ["bold", "italic", "underline"],
            [{ color: [] }, { background: [] }],
            [{ list: "ordered" }, { list: "bullet" }],
            [{ indent: "-1" }, { indent: "+1" }],
            ["link", "image"],
            ["clean"],
          ],
        },
      });

      quillEditor.on("text-change", () => {
        if (quillEditor && props.onChange && !isUpdating) {
          const content = quillEditor.getText().trim();
          props.onChange(content);
        }
      });
    }
  });

  createEffect(() => {
    if (quillEditor && props.value !== undefined) {
      isUpdating = true;

      const currentContent = quillEditor.getText().trim();

      if (currentContent !== props.value) {
        if (props.value && props.value.trim() !== "") {
          quillEditor.setText(props.value, "silent");
        } else {
          quillEditor.setText("", "silent");
        }
      }

      isUpdating = false;
    }
  });

  return (
    <div class="w-full mb-4">
      {props.label && (
        <label class="block font-semibold mb-2 text-sm text-[#797979]">
          {props.label}
        </label>
      )}
      <div class="bg-white border-gray-300 rounded">
        <div ref={editorContainer} class="min-h-[100px]" />
      </div>
    </div>
  );
}

export default TextEditor;