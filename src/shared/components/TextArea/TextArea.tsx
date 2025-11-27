import { createSignal, onMount, Show } from "solid-js";
import Quill from "quill";
import "quill/dist/quill.snow.css";



function TextEditor() {
  const [isOpen, setIsOpen] = createSignal(true);
  const [heroTitle, setHeroTitle] = createSignal("");
  const [heroDescription, setHeroDescription] = createSignal("");

  let quillEditor: Quill | undefined;
  let editorContainer: HTMLDivElement | undefined;
  
  onMount(() => {
    if (editorContainer) {
      quillEditor = new Quill(editorContainer, {
        theme: "snow",
        placeholder: "Enter  description...",
        modules: {
          toolbar: [
            // [{ font: [] }],
            // [{ size: ["small", false, "large", "huge"] }],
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
        if (quillEditor) {
          setHeroDescription(JSON.stringify(quillEditor.getContents()));
        }
      });
    }
  });
  
  const handleSave = () => {
    const data = {
      heroTitle: heroTitle(),
      heroDescription: quillEditor
        ? JSON.stringify(quillEditor.getContents())
        : "{}",
    };
    console.log("Saving data:", data);
    setIsOpen(false);
  };

  const handleDelete = () => {
    setHeroTitle("");
    if (quillEditor) {
      quillEditor.setText("");
    }
    console.log("Deleted");
  };

  return (
    
        <div class="bg-white border border-gray-300 rounded-lg">
            <div ref={editorContainer} class="min-h-[150px]"></div>
        </div>
    
  );
}
export default TextEditor;