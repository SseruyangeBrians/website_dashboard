import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const Jobs = () => {
  return (
    <div class="w-full h-full px-8">
      <div class="flex justify-end">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={["Id ", "Position", "Description", "Team category Id"]}
        bodyElements={[
          ["1", "UI Designer", "Bring your creativity and expertise", ""],
          ["2", "BA Manager", "Lead our business analysing team...", ""],
          [
            "3",
            "Networking solutions",
            "Ensure the quality of our software...",
            "",
          ],
          [
            "4",
            "Front-End Developer",
            "Join our team as a Front-end Developer...",
            "",
          ],
        ]}
      />
    </div>
  );
};

export default Jobs;
