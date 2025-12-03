import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const ServicePage = () => {
  return (
    <div class="w-full h-full px-8">
      <div class="flex justify-end">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={[
          "Hero title ",
          "Hero description",
          "Body title",
          "Body title description",
          "Section one title",
          "Section one description",
        ]}
        bodyElements={[
          [
            "1",
            "Custom soft...",
            "Turn bold idea...",
            "Coding an...",
            "",
            "",
            "",
          ],
          [
            "2",
            "Network sol...",
            "We are at the foref...",
            "Networking",
            "",
            "",
            "",
          ],
        ]}
      />
    </div>
  );
};

export default ServicePage;
