import { type Component, createSignal, onMount } from "solid-js";
import HeroPopup from "../../../features/dashboard/components/PopUp/PopUp";
import PrimaryButton from "../PrimaryButton";
import TextArea from "../TextArea/TextArea";
import TextInput from "../TextInput/TextInput";
import Label from "../Label/Label";
import UploadBox from "../Upload/Upload";
import Quill from "quill";

interface TestimonialItem {
  id: number;
  testimonialTitle: string;
  description: string;
  imageUrl: string;
  personalTitle: string;
  name: string;
}

const Testimonials: Component = () => {
  const [testimonials, setTestimonials] = createSignal<TestimonialItem[]>([
    {
      id: 1,
      testimonialTitle: "Hyde has been Instrum.....",
      description: "Their team's expertis..",
      imageUrl: "https://image.com.jpg",
      personalTitle: "CEO of Chic Boutique",
      name: "John Smith",
    },
    {
      id: 2,
      testimonialTitle: "Working with Hyde was....",
      description: "They understood ou..",
      imageUrl: "https://image.com.jpg",
      personalTitle: "Founder of HungryBi..",
      name: "Sarah Johnson",
    },
    {
      id: 3,
      testimonialTitle: "Hyde developed a com..",
      description: "Their attention to de..",
      imageUrl: "https://image.com.jpg",
      personalTitle: "CEO of EventMasters..",
      name: "Mark Thompson",
    },
    {
      id: 4,
      testimonialTitle: "ProTech Solutions turn..",
      description: "They delivered an ex..",
      imageUrl: "https://image.com.jpg",
      personalTitle: "COO of ProTech Solu..",
      name: "Laura Adams",
    },
  ]);
  const [openPopup, setOpenPopup] = createSignal(false);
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

  const [editingId, setEditingId] = createSignal<number | null>(null);
  const [editForm, setEditForm] = createSignal<TestimonialItem | null>(null);

  const handleEdit = (testimonial: TestimonialItem) => {
    setEditingId(testimonial.id);
    setEditForm({ ...testimonial });
  };

  const handleSave = () => {
    const form = editForm();
    if (form) {
      setTestimonials((prev) =>
        prev.map((item) => (item.id === form.id ? form : item))
      );
      setEditingId(null);
      setEditForm(null);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const updateEditForm = (field: keyof TestimonialItem, value: string) => {
    const form = editForm();
    if (form) {
      setEditForm({ ...form, [field]: value });
    }
  };

  return (
    <div class="min-h-screen bg-gray-50 p-6">
      <div class="max-w-7xl mx-auto">
        <div class="w-full flex justify-end mb-3">
          <PrimaryButton
            text="Add testimonial"
            onClick={() => setOpenPopup(true)}
            class="text-red-600 hover:text-red-800 text-xs font-medium underline"
          />
        </div>
        <HeroPopup
          open={openPopup}
          setOpen={setOpenPopup}
          children={
            <div class="modal-box w-11/12 max-w-1xl bg-white p-6 rounded-xl">
              <div class="overflow-y-auto max-h-[50vh] pr-1">
                <div class="mb-6">
                  <Label text="Testimonial Title" />
                  <TextInput placeholder="Innovative IT Solutions for the Modern Business" />
                </div>

                <div class="mb-6">
                  <Label text="Testimonial Description" />
                  <TextArea />
                </div>

                <div class="mb-6">
                  <Label text="Personal Title" />
                  <TextInput placeholder="Innovative IT Solutions for the Modern Business" />
                </div>

                <div class="mb-6">
                  <Label text="Personal Description" />
                  <TextArea />
                </div>

                <div class="mt-6">
                  <Label text="Picture" />
                  <UploadBox
                    id="hero-logo"
                    label="Add Logo"
                    onUpload={(file) => console.log(file)}
                  />
                </div>

                <div class="modal-action mt-6">
                  <button class="btn text-black px-8 bg-primary">Save</button>
                </div>
              </div>
            </div>
          }
        />
        <div class="bg-white  shadow-sm overflow-hidden">
          <div class="grid grid-cols-12 border-b border-gray-200">
            <div class="col-span-1 px-4 py-3 text-left text-sm font-bold italic text-gray-600"></div>
            <div class="col-span-2 px-4 py-3 text-left text-sm font-bold italic text-gray-600">
              Testimonial Title
            </div>
            <div class="col-span-2 px-4 py-3 text-left text-sm font-bold italic text-gray-600">
              Description
            </div>
            <div class="col-span-2 px-4 py-3 text-left text-sm font-bold italic text-gray-600">
              Image URL
            </div>
            <div class="col-span-2 px-4 py-3 text-left text-sm font-bold italic text-gray-600">
              Personal Title
            </div>
            <div class="col-span-2 px-4 py-3 text-left text-sm font-bold italic text-gray-600">
              Name
            </div>
            <div class="col-span-1 px-4 py-3 text-left text-sm font-bold italic text-gray-600"></div>
          </div>

          <div class="divide-y divide-gray-200">
            {testimonials().map((testimonial) => (
              <div class="grid grid-cols-12 hover:bg-gray-50 transition-colors duration-150">
                <div class="col-span-1 px-4 py-4 text-sm text-gray-900 font-medium">
                  {testimonial.id}
                </div>

                <div class="col-span-2 px-4 py-4 text-sm text-gray-900">
                  {editingId() === testimonial.id ? (
                    <input
                      type="text"
                      value={editForm()?.testimonialTitle || ""}
                      onInput={(e) =>
                        updateEditForm(
                          "testimonialTitle",
                          e.currentTarget.value
                        )
                      }
                      class="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    testimonial.testimonialTitle
                  )}
                </div>

                <div class="col-span-2 px-4 py-4 text-sm text-gray-900">
                  {editingId() === testimonial.id ? (
                    <input
                      type="text"
                      value={editForm()?.description || ""}
                      onInput={(e) =>
                        updateEditForm("description", e.currentTarget.value)
                      }
                      class="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    testimonial.description
                  )}
                </div>

                <div class="col-span-2 px-4 py-4 text-sm text-gray-900">
                  {editingId() === testimonial.id ? (
                    <input
                      type="text"
                      value={editForm()?.imageUrl || ""}
                      onInput={(e) =>
                        updateEditForm("imageUrl", e.currentTarget.value)
                      }
                      class="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    testimonial.imageUrl
                  )}
                </div>

                <div class="col-span-2 px-4 py-4 text-sm text-gray-900">
                  {editingId() === testimonial.id ? (
                    <input
                      type="text"
                      value={editForm()?.personalTitle || ""}
                      onInput={(e) =>
                        updateEditForm("personalTitle", e.currentTarget.value)
                      }
                      class="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    testimonial.personalTitle
                  )}
                </div>

                <div class="col-span-2 px-4 py-4 text-sm text-gray-900">
                  {editingId() === testimonial.id ? (
                    <input
                      type="text"
                      value={editForm()?.name || ""}
                      onInput={(e) =>
                        updateEditForm("name", e.currentTarget.value)
                      }
                      class="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    testimonial.name
                  )}
                </div>

                <div class="col-span-1 px-4 py-4 text-sm">
                  {editingId() === testimonial.id ? (
                    <div class="flex space-x-2">
                      <button
                        onClick={handleSave}
                        class="text-green-600 hover:text-green-800 text-xs font-medium"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        class="text-gray-600 hover:text-gray-800 text-xs font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleEdit(testimonial)}
                      class="text-red-600 hover:text-red-800 text-xs font-medium underline"
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
