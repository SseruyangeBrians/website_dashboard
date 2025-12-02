import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";
import {useQuery} from "@tanstack/solid-query";
import { createEffect, Show } from "solid-js";

const HomePage = () => {
    const homePageQuery = useQuery(()=>({
        queryKey:["home-data"],
        queryFn: async ()=>{
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/home_page`);

            return res.json()
        }
    }))

    createEffect(() => {
        if(homePageQuery.isSuccess){
            console.log(">>>>>stopped", homePageQuery.data.data[0].hero_title);
        }
    })

    return(
        <div class="h-full w-full pt-2 px-6">
            <Show when={homePageQuery.isLoading}>
                <div class="w-full h-full flex justify-center items-start pt-40">
                    <p>Loading...</p>
                </div>
            </Show>

            <Show when={homePageQuery.isError}>
                <div class="w-full h-full flex justify-center items-start pt-40">
                    <p>An error occurred. Try Reloading page.</p>
                </div>
            </Show>

            <Show when={homePageQuery.isSuccess}>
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
                        ["1", "Hero Title", homePageQuery.data.data[0].hero_title],
                        ["2", "Hero Description", homePageQuery.data.data[0].hero_description.h1],
                        ["3", "Section One Title", homePageQuery.data.data[0].section_one_title],
                        ["4", "Section One Description", homePageQuery.data.data[0].section_one_description.p],
                        ["5", "Section Two Title", homePageQuery.data.data[0].section_two_title],
                        ["6", "Section Two Description", homePageQuery.data.data[0].section_two_description.p],
                        ["7", "Section Three Title", homePageQuery.data.data[0].section_three_title],
                        ["8", "Section Three Description", homePageQuery.data.data[0].section_three_description.p],
                        ["9", "Section Four Title", homePageQuery.data.data[0].section_four_title],
                        ["10", "Section Four Description", homePageQuery.data.data[0].section_four_description.p],
                        ["11", "Section Five Title", homePageQuery.data.data[0].section_five_title],
                        ["12", "Section Five Description", homePageQuery.data.data[0].section_five_description.p],
                        ["13", "Section Six Title", homePageQuery.data.data[0].section_six_title],
                        ["14", "Section Six Description", homePageQuery.data.data[0].section_six_description.p],
                    ]}
                />
            </Show>

        </div>
    );
}

export default HomePage;