import { createSignal } from "solid-js";


export default function HeroPopup() {
  const [open, setOpen] = createSignal(false);

  return (
    <>
      <button class="btn btn-primary" onClick={() => setOpen(true)}>
        Edit
      </button>

      <div class={`modal ${open() ? "modal-open" : ""}`}>
        <div class="modal-box w-11/12 max-w-1xl bg-white p-6 rounded-xl">

          
          <div class="overflow-y-auto max-h-[50vh] pr-1">

            
            <div class="mb-6">
              <label class="font-semibold text-gray-700">Hero Title</label>
              <input
                type="text"
                class="input input-bordered border-gray-300 w-full bg-white mt-2"
                placeholder="Innovative IT Solutions for the Modern Business"
              />
            </div>

           
            <div class="mb-8">
              <label class="font-semibold text-gray-700">Hero Description</label>

            

              
              <textarea
                class="textarea textarea-bordered border-gray-300 w-full h-40 bg-white mt-2"
                
              ></textarea>
            </div>

            
            <div class="space-y-8">

            
              <div>
                <label class="font-semibold text-gray-700">Section One Title</label>
                <input
                  type="text"
                  class="input input-bordered border-gray-300 w-full bg-white mt-2"
                  placeholder="We specialize in networking,custom software development......"
                />
              </div>

              <div>
                <label class="font-semibold text-gray-700">Section One Description</label>
                <textarea
                  class="textarea textarea-bordered border-gray-300 w-full h-40 bg-white mt-2"
                  
                ></textarea>
              </div>

            
              <div>
                <label class="font-semibold text-gray-700">Section Two Title</label>
                <input
                  type="text"
                  class="input input-bordered border-gray-300 w-full bg-white mt-2"
                  placeholder="We specialize in networking,custom software development......"
                />
              </div>

              <div>
                <label class="font-semibold text-gray-700">Section Two Description</label>
                <textarea
                  class="textarea textarea-bordered border-gray-300 w-full h-40 bg-white mt-2"
                  
                ></textarea>
              </div>

              <div>
                <label class="font-semibold text-gray-700">Section Three Title</label>
                <input
                  type="text"
                  class="input input-bordered border-gray-300 w-full bg-white mt-2"
                  placeholder="We specialize in networking,custom software development......"
                />
              </div>

               <div>
                <label class="font-semibold text-gray-700">Section Three Description</label>
                <textarea
                  class="textarea textarea-bordered border-gray-300 w-full h-40 bg-white mt-2"
                 
                ></textarea>
              </div>

              <div>
                <label class="font-semibold text-gray-700">Section Four Title</label>
                <input
                  type="text"
                  class="input input-bordered border-gray-300 w-full bg-white mt-2"
                  placeholder="We specialize in networking,custom software development......"
                />
              </div>

               <div>
                <label class="font-semibold text-gray-700">Section Four Description</label>
                <textarea
                  class="textarea textarea-bordered border-gray-300 w-full h-40 bg-white mt-2"
                  
                ></textarea>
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
