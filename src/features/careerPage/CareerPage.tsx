import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const CareerPage = () => {
  return (
    <div class="w-full h-full px-8">
      <div class="flex justify-end">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={[" ", "Name", "Details"]}
        bodyElements={[
          ["1", "Hero Title", ""],
          ["2", "Hero Description", ""],
        ]}
      />
    </div>
  );
};

export default CareerPage;
