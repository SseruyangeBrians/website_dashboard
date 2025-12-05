import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const BackgroundImages = () => {
  return (
    <div class="w-full h-full px-8">
      <div class="flex justify-end">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={["Id ", "Image URL", "Page Id"]}
        bodyElements={[
          ["1", "https//Image.com.jpg", ""],
          ["2", "https//Image.com.jpg", ""],
          ["3", "https//Image.com.jpg", ""],
          ["4", "https//Image.com.jpg", ""],
        ]}
      />
    </div>
  );
};

export default BackgroundImages;
