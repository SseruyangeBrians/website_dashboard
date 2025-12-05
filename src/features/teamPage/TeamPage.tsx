import { useQuery } from "@tanstack/solid-query";
import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const TeamPage = () => {

  const teamPageQuery = useQuery(() => ({
    queryKey: ["team-data"],
    queryFn: async () => {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/blog_page`
      );

      return res.json();
    },
  }));

  return (
    <div class="h-full w-full pt-2 px-6">
      <div class="flex justify-end py-1">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={[" ", "Name", "Details"]}
        bodyElements={[
          ["1", "Hero Title", ""],
          ["2", "Hero Description", ""],
          ["3", "section one title"],
          ["4", "Section one description"],
        ]}
      />
    </div>
  );
};

export default TeamPage;
