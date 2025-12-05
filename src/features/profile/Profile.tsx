import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const Profile = () => {
  return (
    <div class="w-full h-full px-8">
      <div class="flex justify-end">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={["Id", "Author ", "Bio", "Title", "Image URL"]}
        bodyElements={[
          ["1", "Laura Turner", "Software Dev...", "Custom Software", ""],
          ["2", "Laura Turner", "Design", "UI Designer", ""],
          ["3", "Laura Turner", "Networking", "Networker", ""],
          ["4", "Laura Turner", "Transpotation..", "Networking Page..", ""],
        ]}
      />
    </div>
  );
};

export default Profile;
