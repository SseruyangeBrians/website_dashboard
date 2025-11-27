import { createSignal, onMount } from "solid-js";
import Quill from "quill";
import TextArea from "../../../../shared/components/TextArea/TextArea";
import TextInput from "../../../../shared/components/TextInput/TextInput";
import Label from "../../../../shared/components/Label/Label";
import Dropdown from "../../../../shared/components/Dropdown/Dropdown";
import UploadBox from "../../../../shared/components/Upload/Upload";

export default function HeroPopup() {
    const [open, setOpen] = createSignal(false);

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
    <>
      <button class="btn btn-primary" onClick={() => setOpen(true)}>
        Edit
      </button>

      <div class={`modal ${open() ? "modal-open" : ""}`}>
        <div class="modal-box w-11/12 max-w-1xl bg-white p-6 rounded-xl">
  
          <div class="overflow-y-auto max-h-[50vh] pr-1">

            <div class="mb-6">
                <Label text="Hero Title" />
                <TextInput
                placeholder= "Innovative IT Solutions for the Modern Business"
            />    
            </div>

           <div>
            <Label text="Hero Description"/>
           </div>
            <div class="mb-8">
              <TextArea/>

            </div>
 
            <div class="space-y-8">

              <div>
               <Label text="Section One Title"/>
                <TextInput
                  placeholder="We specialize in networking,custom software development......"
                /> 
              </div>

              <div>
                <Label text="Section One Description"/>
                <TextArea/>
              </div>

              <div>
                <Label text="Section Two Title"/>
                <TextInput
                  placeholder="We specialize in networking,custom software development......"
                />
              </div>

              <div>
                <Label text="Section Two Description"/>
                <TextArea/>
                
            </div>

              <div>
                <Label text="Section Three Title"/>
                <TextInput
                  placeholder="We specialize in networking,custom software development......"
                />
              </div>

                <div>
                <Label text="Section Three Description"/>
                 <TextArea/>
            
              </div> 

              <div>
                <Label text="Section Four Title"/>
                <TextInput
                  placeholder="We specialize in networking,custom software development......"
                  value=""
                />
              </div>

               <div>
                <Label text="Section Four Description"/>
                <TextArea/>  
              </div>
              
            <div>
            <Dropdown
                placeholder="Category"
                options={["Design", "Management", "Development", "QA"]}
            />
            </div>

            <div class="mt-6">
                <Label text="Logo" />
                <UploadBox id="hero-logo" label="Add Logo" onUpload={(file) => console.log(file)} />
            </div>


            </div>

          </div>

          <div class="modal-action mt-6 ">
            <button class="btn text-white px-8 bg-primary">Delete</button>
            <button class="btn text-black px-8 bg-neutral-content">Save</button>
          </div>
        </div>

        <label class="modal-backdrop" onClick={() => setOpen(false)}></label>
      </div>
    </>
  );
}
