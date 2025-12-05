import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const Questions = () => {
  return (
    <div class="w-full h-full px-8">
      <div class="flex justify-end">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={["Id ", "Questions", "Answer", "Page Id"]}
        bodyElements={[
          ["1", "What service does...", "Hyde Innovations Ltd", ""],
          ["2", "How can Hyde help...", "Hyde Innovations Ltd", ""],
          ["3", "What industries do...", "Hyde Innovations Ltd", ""],
          ["4", "Do you offer ongoing...", "Hyde Innovations Ltd", ""],
        ]}
      />
    </div>
  );
};

export default Questions;
