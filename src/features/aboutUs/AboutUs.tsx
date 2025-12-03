import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";
import { useQuery } from "@tanstack/solid-query";
import { createEffect, Show } from "solid-js";

const AboutUs = () => {
  const homePageQuery = useQuery(() => ({
    queryKey: ["home-data"],
    queryFn: async () => {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/home_page`
      );

      return res.json();
    },
  }));

  createEffect(() => {
    if (homePageQuery.isSuccess) {
      console.log(">>>>>stopped", homePageQuery.data.data[0].hero_title);
    }
  });

  return (
    <div class="h-full w-full pt-2 px-6">
      <Show when={homePageQuery.isLoading}>
        <div class="w-full h-full flex justify-center items-start pt-40">
          <p>Loading...</p>
        </div>
      </Show>

      <Show when={homePageQuery.isError}>
        <div class="w-full h-full flex justify-center items-start pt-40">
          <p>An error occurred. Try Reloading page.</p>
        </div>
      </Show>

      <Show when={homePageQuery.isSuccess}>
        <div class="flex justify-end py-1">
          <PrimaryButton
            text="Edit"
            onClick={() => {}}
            class="text-primary btn btn-sm bg-transparent border-none shadow-none"
          />
        </div>
        <HydeTable
          headerElements={[" ", "Name", "Detail"]}
          bodyElements={[
            ["1", "Hero Title", homePageQuery.data.data[0].hero_title],
            [
              "2",
              "Hero Description",
              homePageQuery.data.data[0].hero_description.h1,
            ],
            ["3", "The Hyde Story"],
            ["4", "Section one Title"],
            ["5", "Section one description"],
            ["6", "Section two Title"],
            ["7", "Section two description"],
          ]}
        />
      </Show>
    </div>
  );
};

export default AboutUs;
