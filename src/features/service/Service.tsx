import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const Service = () => {
  return (
    <div class="w-full h-full px-8">
      <div class="flex justify-end">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={["Hero title ", "Hero description", "Category"]}
        bodyElements={[
          ["1", "Software development", "Frontend development", ""],
          ["2", "Network solutions...", "We build tailored network...", ""],
        ]}
      />
    </div>
  );
};

export default Service;
