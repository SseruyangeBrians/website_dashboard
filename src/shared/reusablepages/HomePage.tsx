import { createSignal, onMount } from "solid-js";
import HeroPopup from "../../features/dashboard/components/PopUp/PopUp";
import PrimaryButton from "../components/PrimaryButton";
import TextArea from "../components/TextArea/TextArea";
import TextInput from "../components/TextInput/TextInput";
import Label from "../components/Label/Label";
import Dropdown from "../components/Dropdown/Dropdown";
import UploadBox from "../components/Upload/Upload";
import Quill from "quill";

interface ContentItem {
  id: number;
  name: string;
  detail: string;
}

const HomePage = () => {
  const [openHeroPopup, setOpenHeroPopup] = createSignal(false);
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
          ["link", "image"],
        ],
      },
    });
  });

  const contentData: ContentItem[] = [
    {
      id: 1,
      name: "Hero title",
      detail: "Innovative IT Solutions for the Modern Business",
    },
    {
      id: 2,
      name: "Hero description",
      detail:
        "We specialize in networking, custom software development, UI/UX design...",
    },
    { id: 3, name: "Section one title", detail: "Who is Hyde Anyway?" },
    {
      id: 4,
      name: "Section one description",
      detail:
        "Hyde Innovation Limited is a dynamic and innovative Technology company...",
    },
    { id: 5, name: "Section two title", detail: "The Hyde Story" },
    {
      id: 6,
      name: "Section two description",
      detail:
        "Since its inception in 2019, Hyde Innovation Limited has been at the forefront...",
    },
    { id: 7, name: "Section three title", detail: "Our Services" },
    {
      id: 8,
      name: "Section three description",
      detail: "Our approach goes beyond just offering security tools...",
    },
    {
      id: 9,
      name: "Section four title",
      detail: "Why Choose Hyde Innovations",
    },
    {
      id: 10,
      name: "Section four description",
      detail: "Experience excellence in digital craftsmanship...",
    },
    {
      id: 11,
      name: "Section five title",
      detail: "What our Clients say About us",
    },
    {
      id: 12,
      name: "Section five description",
      detail: "We provide a full spectrum of IT services...",
    },
    { id: 13, name: "Section six title", detail: "Frequently Asked Questions" },
    {
      id: 14,
      name: "Section six description",
      detail:
        "Still have any questions? Contact us at info@hydeinnovations.com",
    },
  ];

  return (
    <div class="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div class="max-w-7xl mx-auto">
        <div class="w-full flex justify-end mb-3">
          <PrimaryButton
            text="Edit"
            onClick={() => setOpenHeroPopup(true)}
            class="text-red-600 hover:text-red-800 text-xs font-medium underline"
          />
        </div>

        <div class="bg-white shadow-sm overflow-hidden">
          <HeroPopup
            open={openHeroPopup}
            setOpen={setOpenHeroPopup}
            children={
              <div class="modal-box w-11/12 max-w-1xl bg-white p-6 rounded-xl">
                <div class="overflow-y-auto max-h-[50vh] pr-1">
                  <div class="mb-6">
                    <Label text="Hero Title" />
                    <TextInput placeholder="Innovative IT Solutions for the Modern Business" />
                  </div>

                  <div class="mb-6">
                    <Label text="Hero Description" />
                    <TextArea />
                  </div>

                  <div class="mb-6">
                    <Label text="Section One Title" />
                    <TextInput placeholder="Section One Title..." />
                  </div>

                  <div class="mb-6">
                    <Label text="Section One Description" />
                    <TextArea />
                  </div>

                  <div class="mb-6">
                    <Label text="Category" />
                    <Dropdown
                      placeholder="Category"
                      options={["Design", "Management", "Development", "QA"]}
                    />
                  </div>

                  <div class="mt-6">
                    <Label text="Logo" />
                    <UploadBox
                      id="hero-logo"
                      label="Add Logo"
                      onUpload={(file) => console.log(file)}
                    />
                  </div>
                </div>
                <div class="modal-action mt-6">
                  <button class="btn text-white px-8 bg-primary">Delete</button>
                  <button class="btn text-black px-8 bg-neutral-content">
                    Save
                  </button>
                </div>
              </div>
            }
          />

          <div class="grid grid-cols-12 border-b border-gray-200 mt-4">
            <div class="col-span-1 px-4 py-3 text-sm font-bold italic text-gray-700"></div>
            <div class="col-span-3 px-4 py-3 text-left font-bold italic text-gray-700">
              Name
            </div>
            <div class="col-span-8 px-4 py-3 text-left font-bold italic text-gray-700">
              Detail
            </div>
          </div>

          <div class="divide-y divide-gray-200">
            {contentData.map((item) => (
              <div class="grid grid-cols-12 hover:bg-gray-50 transition-colors">
                <div class="col-span-1 px-4 py-4 text-sm text-gray-900 font-medium">
                  {item.id}
                </div>

                <div class="col-span-3 px-4 py-4 text-sm text-gray-900">
                  {item.name}
                </div>

                <div class="col-span-8 px-4 py-4 text-sm text-gray-900">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
