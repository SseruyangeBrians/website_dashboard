import { type Component } from "solid-js";

interface ContentItem {
  id: number;
  name: string;
  detail: string;
}

const HomePage: Component = () => {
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
        "We specialize in networking, custom software development, UI/UX design, and branding............",
    },
    {
      id: 3,
      name: "Section one title",
      detail: "Who is Hyde Anyway?",
    },
    {
      id: 4,
      name: "Section one description",
      detail:
        "Hyde Innovation Limited is a dynamic and innovative Technology company specializing..........",
    },
    {
      id: 5,
      name: "Section two title",
      detail: "The Hyde Story",
    },
    {
      id: 6,
      name: "Section two description",
      detail:
        "Since its inception in 2019, Hyde Innovation Limited has been at the forefront of ...............",
    },
    {
      id: 7,
      name: "Section three title",
      detail: "Our Services",
    },
    {
      id: 8,
      name: "Section three description",
      detail:
        "Our approach goes beyond just offering security tools. We integrate advanced...............",
    },
    {
      id: 9,
      name: "Section four title",
      detail: "Why Choose Hyde Innovations",
    },
    {
      id: 10,
      name: "Section four description",
      detail:
        "Experience excellence in digital craftsmanship with our team of skilled professional.......",
    },
    {
      id: 11,
      name: "Section five title",
      detail: "What our Clients say ABout us",
    },
    {
      id: 12,
      name: "Section five description",
      detail:
        "We provide a full spectrum of IT services - from designing intuitive user interfaces to ......",
    },
    {
      id: 13,
      name: "Section six title",
      detail: "Frequently Asked Questions",
    },
    {
      id: 14,
      name: "Section six discription",
      detail:
        "Still have any questions ? Contact our team via info@hydeinnovations.com",
    },
  ];

  return (
    <div class="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div class="max-w-7xl mx-auto">
        <div class="bg-white  shadow-sm overflow-hidden">
          <div class="grid grid-cols-12  border-b border-gray-200">
            <div class="col-span-1 px-4 py-3 text-left text-sm font-bold italic text-gray-700  border-gray-200"></div>
            <div class="col-span-3 px-4 py-3 text-left text-big font-bold italic text-gray-700  border-gray-200">
              Name
            </div>
            <div class="col-span-8 px-4 py-3 text-left text-big font-bold italic text-gray-700">
              Detail
            </div>
          </div>

          <div class="divide-y divide-gray-200">
            {contentData.map((item) => (
              <div class="grid grid-cols-12 hover:bg-gray-50 transition-colors">
                <div class="col-span-1 px-4 py-4 text-sm text-gray-900  border-gray-200 font-medium">
                  {item.id}
                </div>

                <div class="col-span-3 px-4 py-4 text-sm text-gray-900  border-gray-200 ">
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
