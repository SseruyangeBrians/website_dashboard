import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";

const ContactPage = () => {
  return (
    <div class="w-full h-full px-8">
      <div class="flex justify-end">
        <PrimaryButton text="Edit" onClick={() => {}} class="text-primary" />
      </div>
      <HydeTable
        headerElements={[" ", "Name", "Details"]}
        bodyElements={[["1", "Hero Title", "Contact Us"]]}
      />
    </div>
  );
};

export default ContactPage;
