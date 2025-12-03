import { createStore } from "solid-js/store";
import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";
import { useQuery } from "@tanstack/solid-query";
import { createEffect, createSignal, Show } from "solid-js";
import HeroPopup from "../../shared/components/Popup/PopUp";
import TextInput from "../../shared/components/TextInput/TextInput";
import TextEditor from "../../shared/components/TextArea/TextArea";
import {CircleCheckBig} from "lucide-solid";

const AboutUs = () => {
  const [isOpen, setIsOpen] = createSignal<boolean>(false);
  const [isUpdating, setIsUpdating] = createSignal<boolean>(false);
  const [updateSuccessful, setUpdateSuccessful] = createSignal<boolean>(false);

  const aboutUsPageQuery = useQuery(() => ({
    queryKey: ["aboutUs-data"],
    queryFn: async () => {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/about_us_page`
      );

      return res.json();
    },
  }));

  const [formData, setFormData] = createStore({
    "hero_description": {
        "h1": ""
    },
    "hero_title": "",
    "hyde_story": {
        "h1": "",
        "p": ""
    },
    "section_one_description": {
        "p": ""
    },
    "section_one_title": "",
    "section_two_description": {
        "p": ""
    },
    "section_two_title": ""
  });

  createEffect(() => {
    if (aboutUsPageQuery.isSuccess && aboutUsPageQuery.data) {
      setFormData({
          "hero_title": aboutUsPageQuery.data.data[0].hero_title || "",    
          "hero_description": {
              "h1": aboutUsPageQuery.data.data[0].hero_description.h1 || "",
          },
          "hyde_story":{
            "h1": aboutUsPageQuery.data.data[0].hyde_story.h1,
            "p": aboutUsPageQuery.data.data[0].hyde_story.p
          },
          "section_one_title": aboutUsPageQuery.data.data[0].section_one_title || "",
          "section_one_description": {
              "p": aboutUsPageQuery.data.data[0].section_one_description.p
          },
          "section_two_title": aboutUsPageQuery.data.data[0].section_two_title || "",
          "section_two_description": {
              "p": aboutUsPageQuery.data.data[0].section_two_description.p || ""
          }     
      })
    }
  });

  const handleSubmit = async (e: SubmitEvent) => {
      e.preventDefault();
      setIsUpdating(true);

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/about_us_page`,{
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
    if (aboutUsPageQuery.data) {
      setFormData({
        "hero_title": aboutUsPageQuery.data.data[0].hero_title || "",    
        "hero_description": {
            "h1": aboutUsPageQuery.data.data[0].hero_description.h1 || "",
        },
        "hyde_story":{
          "h1": aboutUsPageQuery.data.data[0].hyde_story.h1,
          "p": aboutUsPageQuery.data.data[0].hyde_story.p
        },
        "section_one_title": aboutUsPageQuery.data.data[0].section_one_title || "",
        "section_one_description": {
            "p": aboutUsPageQuery.data.data[0].section_one_description.p
        },
        "section_two_title": aboutUsPageQuery.data.data[0].section_two_title || "",
        "section_two_description": {
            "p": aboutUsPageQuery.data.data[0].section_two_description.p || ""
        }
      });
    }

    setIsOpen(false);
  };


  return (
    <div class="h-full w-full pt-2 px-6">
      <Show when={aboutUsPageQuery.isLoading}>
        <div class="w-full h-full flex justify-center items-start pt-40">
          <p>Loading...</p>
        </div>
      </Show>

      <Show when={aboutUsPageQuery.isError}>
        <div class="w-full h-full flex justify-center items-start pt-40">
          <p>An error occurred. Try Reloading page.</p>
        </div>
      </Show>

      <Show when={aboutUsPageQuery.isSuccess}>
        <div class="flex justify-end py-1">
          <PrimaryButton
            text="Edit"
            onClick={() => setIsOpen(true)}
            class="text-primary btn btn-sm bg-transparent border-none shadow-none"
          />
        </div>
        <HydeTable
          headerElements={[" ", "Name", "Detail"]}
          bodyElements={[
            ["1", "Hero Title", aboutUsPageQuery.data.data[0].hero_title],
            ["2", "Hero Description", aboutUsPageQuery.data.data[0].hero_description.h1],
            ["3", "The Hyde Story", aboutUsPageQuery.data.data[0].hyde_story.h1],
            ["4", "Section one Title", aboutUsPageQuery.data.data[0].section_one_title],
            ["5", "Section one description", aboutUsPageQuery.data.data[0].section_one_description.p],
            ["6", "Section two Title", aboutUsPageQuery.data.data[0].section_two_title],
            ["7", "Section two description", aboutUsPageQuery.data.data[0].section_two_description.p],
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
                              label="Hero Description"
                              value={formData.hero_description.h1}
                              onChange={(e) => setFormData("hero_description", "h1", e)}
                          />
                          <TextInput
                            label="Hyde Story H1"
                            value={formData.hyde_story.h1}
                            onInput={(e) => setFormData("hyde_story", "h1", e.currentTarget.value)}
                          />
                          <TextEditor
                            label="Hyde Story P"
                            value={formData.hyde_story.p}
                            onChange={(e) => setFormData("hyde_story", "p", e)}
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
                          <TextInput
                              label="Section Two Title"
                              value={formData.section_two_title}
                              onInput={(e) => setFormData("section_two_title", e.currentTarget.value)}
                          />
                          <TextEditor 
                              label="Section Two Description"
                              value={formData.section_two_description.p}
                              onChange={(e) => setFormData("section_two_description", "p", e)}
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

export default AboutUs;
