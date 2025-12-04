import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const TeamCategory = () => {
  return (
    <div class="w-full h-full px-8">
      <div class="flex justify-end">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={["Id ", "Page"]}
        bodyElements={[
          ["1", "Home Page"],
          ["2", "Design Page"],
          ["3", "Care"],
          ["4", "https://Image.com.jpg"],
        ]}
      />
    </div>
  );
};

export default TeamCategory;
