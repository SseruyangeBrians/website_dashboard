import { type Component,onMount } from "solid-js";
import Quill from "quill";
// import TextArea from "../../../../shared/components/TextArea/TextArea";
// import TextInput from "../../../../shared/components/TextInput/TextInput";
// import Label from "../../../../shared/components/Label/Label";
// import Dropdown from "../../../../shared/components/Dropdown/Dropdown";
// import UploadBox from "../../../../shared/components/Upload/Upload";

interface PopupProps {
  open: () => boolean;
  setOpen: (value: boolean) => void;
  children: any;
  
}

const HeroPopup: Component<PopupProps> = (props) => {
  let quillEditor!: HTMLDivElement;
  let quill;

  onMount(() => {
    quill = new Quill(quillEditor, {
      theme: "snow",
      placeholder: "Write hero description...",
      modules: {
        toolbar: [
          [{ font: [] }],
          [{ size: [] }],
          ["bold", "italic", "underline"],
          [{ color: [] }, { background: [] }],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ align: [] }],
          ["link", "image"]
        ]
      }
    });
  });

  return (
    <div class={`modal ${props.open() ? "modal-open" : ""}`}>
      {props.children}
      <label class="modal-backdrop" onClick={() => props.setOpen(false)}></label>

    </div>
  );
};

export default HeroPopup;
