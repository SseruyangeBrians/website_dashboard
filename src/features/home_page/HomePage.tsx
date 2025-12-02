import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";


const HomePage = () => {
    return(
        <div class="h-full w-full pt-2 px-6">
            <div class="flex justify-end py-1">
                <PrimaryButton
                    text="Edit"
                    onClick={() => {}}
                    class="text-primary btn btn-sm bg-transparent border-none shadow-none"
                />
            </div>
            <HydeTable
                headerElements={[" ", "Name", "Detail"]}
                bodyElements={[
                    ["1", "Hero Title", "Innovative IT Solutions"],
                    ["2", "Hero body", "Innovative IT Solutions"],
                ]}
            />
        </div>
    );
}

export default HomePage;