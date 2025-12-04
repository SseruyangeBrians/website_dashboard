import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";
import { createStore } from "solid-js/store";
import HeroPopup from "../../shared/components/Popup/PopUp";
import TextInput from "../../shared/components/TextInput/TextInput";
import TextEditor from "../../shared/components/TextArea/TextArea";
import {CircleCheckBig} from "lucide-solid";
import { useQuery } from "@tanstack/solid-query";
import { createEffect, createSignal, Show } from "solid-js";

const ContactPage = () => {
  const [isOpen, setIsOpen] = createSignal<boolean>(false);
  const [isUpdating, setIsUpdating] = createSignal<boolean>(false);
  const [updateSuccessful, setUpdateSuccessful] = createSignal<boolean>(false);

  const contactUsPageQuery = useQuery(() => ({
    queryKey: ["contactUs-data"],
    queryFn: async () => {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/contact_page`
      );

      return res.json();
    },
  }));

  const [formData, setFormData] = createStore({
    "hero_description": {
        "h1": "",
        "p":""
    },
    "hero_title": "",
    "section_one_description": {
        "p": ""
    },
    "section_one_title": "",
  });

  createEffect(() => {
    if (contactUsPageQuery.isSuccess && contactUsPageQuery.data) {
      setFormData({
          "hero_title": contactUsPageQuery.data.data[0].hero_title || "",    
          "hero_description": {
              "h1": contactUsPageQuery.data.data[0].hero_description.h1 || "",
              "p": contactUsPageQuery.data.data[0].hero_description.p || "",
          },
          "section_one_title": contactUsPageQuery.data.data[0].section_one_title || "",
          "section_one_description": {
              "p": contactUsPageQuery.data.data[0].section_one_description.p
          }    
      })
    }
  });

  const handleSubmit = async (e: SubmitEvent) => {
      e.preventDefault();
      setIsUpdating(true);

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/contact_page`,{
          method: 'PATCH',
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify(formData)
      });

      if(res.status === 200){
          setIsUpdating(false);
          setUpdateSuccessful(true);
      }

      setTimeout(()=>{
          setIsOpen(false);

          setUpdateSuccessful(false);
      }, 3000)

  }

  const resetForm = () => {
    if (contactUsPageQuery.data) {
      setFormData({
          "hero_title": contactUsPageQuery.data.data[0].hero_title || "",    
          "hero_description": {
              "h1": contactUsPageQuery.data.data[0].hero_description.h1 || "",
              "p": contactUsPageQuery.data.data[0].hero_description.p || "",
          },
          "section_one_title": contactUsPageQuery.data.data[0].section_one_title || "",
          "section_one_description": {
              "p": contactUsPageQuery.data.data[0].section_one_description.p
          }    
      })
    }

    setIsOpen(false);
  };

  return (
    <div class="h-full w-full pt-2 px-6">
      <Show when={contactUsPageQuery.isLoading}>
        <div class="w-full h-full flex justify-center items-start pt-40">
          <p>Loading...</p>
        </div>
      </Show>

      <Show when={contactUsPageQuery.isError}>
        <div class="w-full h-full flex justify-center items-start pt-40">
          <p>An error occurred. Try Reloading page.</p>
        </div>
      </Show>
      <Show when={contactUsPageQuery.isSuccess}>
        <div class="flex justify-end py-1">
            <PrimaryButton
              text="Edit"
              onClick={() => setIsOpen(true)}
              class="text-primary btn btn-sm bg-transparent border-none shadow-none"
            />
        </div>
          <HydeTable
            headerElements={[" ", "Name", "Details"]}
            bodyElements={[
              ["1", "Hero Title", contactUsPageQuery.data.data[0].hero_title],
              ["2", "Hero Description", contactUsPageQuery.data.data[0].hero_description.h1],
              ["3", "Section One Title", contactUsPageQuery.data.data[0].section_one_title],
              ["4", "Section one Description", contactUsPageQuery.data.data[0].section_one_description.p],
            ]}
          />
      </Show>

      <HeroPopup 
          open={isOpen} 
          setOpen={setIsOpen} 
          children={
              <div class="card bg-white w-[500px] h-[500px] overflow-y-auto relative">
                  {
                      isUpdating() && !updateSuccessful() ?
                          <div class="h-full w-full absolute top-0 left-0 z-2 bg-[#00000099] flex justify-center items-center">
                              <p class="text-white font-bold">Updating...</p>
                          </div>
                      : !isUpdating() && updateSuccessful() ?
                          <div class="h-full w-full absolute top-0 left-0 z-2 bg-[#00000099] flex flex-col gap-4 justify-center items-center">
                              <CircleCheckBig color="#16a34a" size={34}/>
                              <p class="text-white font-bold">Successfully updated</p>
                          </div>
                      :
                          <></>

                  }
                  <form onSubmit={handleSubmit}>
                      <div class="h-[450px] w-full overflow-y-auto p-4">
                          <TextInput
                              label="Hero Title"
                              value={formData.hero_title}
                              onInput={(e) => setFormData("hero_title", e.currentTarget.value)}
                          />
                          <TextEditor 
                              label="Hero Description H1"
                              value={formData.hero_description.h1}
                              onChange={(e) => setFormData("hero_description", "h1", e)}
                          />
                          <TextEditor 
                              label="Hero Description P"
                              value={formData.hero_description.p}
                              onChange={(e) => setFormData("hero_description", "p", e)}
                          />
                          <TextInput
                              label="Section One Title"
                              value={formData.section_one_title}
                              onInput={(e) => setFormData("section_one_title", e.currentTarget.value)}
                          />
                          <TextEditor 
                              label="Section One Description"
                              value={formData.section_one_description.p}
                              onChange={(e) => setFormData("section_one_description", "p", e)}
                          />
                      </div>
                      <div class="h-[50px] w-full flex justify-end items-center gap-4 px-4">
                          <PrimaryButton
                              text="Delete"
                              type="button"
                              onClick={resetForm}
                              class="bg-primary text-sm text-white h-[35px] w-[100px] rounded-sm font-bold"
                          />
                          <PrimaryButton
                              text={isUpdating() ? "Saving..." : "Save"}
                              type="submit"
                              onClick={() => handleSubmit}
                              class="bg-transparent border h-[35px] w-[100px] rounded-sm font-bold text-sm"
                          />
                      </div>
                  </form>
              </div>
          }
      />
    </div>
  );
};

export default ContactPage;
