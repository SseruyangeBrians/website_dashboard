import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const StoryLine = () => {
  return (
    <div class="w-full h-full px-8">
      <div class="flex justify-end">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={["Year ", "Title", "Description"]}
        bodyElements={[
          ["1", "2017", "Design", ""],
          ["2", "2024", "We build tailored network", ""],
        ]}
      />
    </div>
  );
};

export default StoryLine;
