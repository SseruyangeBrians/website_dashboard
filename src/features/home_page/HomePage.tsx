import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";
import {useQuery} from "@tanstack/solid-query";
import { createEffect, Show, createSignal } from "solid-js";
import { createStore } from "solid-js/store";
import HeroPopup from "../../shared/components/Popup/PopUp";
import TextInput from "../../shared/components/TextInput/TextInput";
import TextEditor from "../../shared/components/TextArea/TextArea";
import {CircleCheckBig} from "lucide-solid";

const HomePage = () => {
    const [isOpen, setIsOpen] = createSignal<boolean>(false);
    const [isUpdating, setIsUpdating] = createSignal<boolean>(false);
    const [updateSuccessful, setUpdateSuccessful] = createSignal<boolean>(false);
    
    const homePageQuery = useQuery(()=>({
        queryKey:["home-data"],
        queryFn: async ()=>{
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/home_page`);

            return res.json()
        }
    }));


    const [formData, setFormData] = createStore({
        "hero_title": "",    
        "hero_description": {
            "h1": "",
            "p": ""
        },
        "section_one_title": "",
        "section_one_description": {
            "p": ""
        },
        "section_two_title": "",
        "section_two_description": {
            "p": ""
        },
        "section_three_title": "",
        "section_three_description": {
            "p": ""
        },
        "section_four_title": "",   
        "section_four_description": {
            "p": ""
        },
        "section_five_title": "",
        "section_five_description": {
            "p": ""
        },
        "section_six_title": "",
        "section_six_description": {
            "p": ""
        },
    });

    createEffect(() => {
        if(homePageQuery.isSuccess && homePageQuery.data){
            setFormData({
                "hero_title": homePageQuery.data.data[0].hero_title || "",    
                "hero_description": {
                    "h1": homePageQuery.data.data[0].hero_description.h1 || "",
                    "p": homePageQuery.data.data[0].hero_description.p || ""
                },
                "section_one_title": homePageQuery.data.data[0].section_one_title || "",
                "section_one_description": {
                    "p": homePageQuery.data.data[0].section_one_description.p
                },
                "section_two_title": homePageQuery.data.data[0].section_two_title || "",
                "section_two_description": {
                    "p": homePageQuery.data.data[0].section_two_description.p || ""
                },
                "section_three_title": homePageQuery.data.data[0].section_three_title || "",
                "section_three_description": {
                    "p": homePageQuery.data.data[0].section_three_description.p || ""
                },
                "section_four_title": homePageQuery.data.data[0].section_four_title || "",
                "section_four_description": {
                    "p": homePageQuery.data.data[0].section_four_description.p || ""
                },
                "section_five_title": homePageQuery.data.data[0].section_five_title || "",
                "section_five_description": {
                    "p": homePageQuery.data.data[0].section_five_description.p || ""
                },
                "section_six_title": homePageQuery.data.data[0].section_six_title || "",
                "section_six_description": {
                    "p": homePageQuery.data.data[0].section_six_description.p || ""
                },      
            })
        }
    });

    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        setIsUpdating(true);

        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/home_page`,{
            method: 'PATCH',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(formData)
        });

        if(res.status === 200){
            setIsUpdating(false);
            setUpdateSuccessful(true);
        }

        setTimeout(()=>{
            setIsOpen(false);

            setUpdateSuccessful(false);
        }, 3000)

    }

    const resetForm = () => {
        if (homePageQuery.data) {
            setFormData({
                "hero_title": homePageQuery.data.data[0].hero_title || "",    
                "hero_description": {
                    "h1": homePageQuery.data.data[0].hero_description.h1 || "",
                    "p": homePageQuery.data.data[0].hero_description.p || ""
                },
                "section_one_title": homePageQuery.data.data[0].section_one_title || "",
                "section_one_description": {
                    "p": homePageQuery.data.data[0].section_one_description.p
                },
                "section_two_title": homePageQuery.data.data[0].section_two_title || "",
                "section_two_description": {
                    "p": homePageQuery.data.data[0].section_two_description.p || ""
                },
                "section_three_title": homePageQuery.data.data[0].section_three_title || "",
                "section_three_description": {
                    "p": homePageQuery.data.data[0].section_three_description.p || ""
                },
                "section_four_title": homePageQuery.data.data[0].section_four_title || "",
                "section_four_description": {
                    "p": homePageQuery.data.data[0].section_four_description.p || ""
                },
                "section_five_title": homePageQuery.data.data[0].section_five_title || "",
                "section_five_description": {
                    "p": homePageQuery.data.data[0].section_five_description.p || ""
                },
                "section_six_title": homePageQuery.data.data[0].section_six_title || "",
                "section_six_description": {
                    "p": homePageQuery.data.data[0].section_six_description.p || ""
                },      
            })
        }

        setIsOpen(false);
    };

    return(
        <div class="h-full w-full pt-2 px-4 flex flex-col">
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
                        onClick={() => setIsOpen(true)}
                        class="text-primary btn btn-sm bg-transparent border-none shadow-none"
                        />
                </div>
                <div class="overflow-y-auto h-full w-full flex flex-1 p-2">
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
                </div>
            </Show>

            <HeroPopup 
                open={isOpen} 
                setOpen={setIsOpen} 
                children={
                    <div class="card bg-white w-[500px] h-[500px] overflow-y-auto relative">
                        {
                            isUpdating() && !updateSuccessful() ?
                                <div class="h-full w-full absolute top-0 left-0 z-2 bg-[#00000099] flex justify-center items-center">
                                    <p class="text-white font-bold">Updating...</p>
                                </div>
                            : !isUpdating() && updateSuccessful() ?
                                <div class="h-full w-full absolute top-0 left-0 z-2 bg-[#00000099] flex flex-col gap-4 justify-center items-center">
                                    <CircleCheckBig color="#16a34a" size={34}/>
                                    <p class="text-white font-bold">Successfully updated</p>
                                </div>
                            :
                                <></>

                        }
                        <form onSubmit={handleSubmit}>
                            <div class="h-[450px] w-full overflow-y-auto p-4">
                                <TextInput
                                    label="Hero Title"
                                    value={formData.hero_title}
                                    onInput={(e) => setFormData("hero_title", e.currentTarget.value)}
                                />
                                <TextEditor 
                                    label="Hero Description H1"
                                    value={formData.hero_description.h1}
                                    onChange={(e) => setFormData("hero_description", "h1", e)}
                                />
                                <TextEditor 
                                    label="Hero Description P"
                                    value={formData.hero_description.p}
                                    onChange={(e) => setFormData("hero_description", "p", e)}
                                />
                                <TextInput
                                    label="Section One Title"
                                    value={formData.section_one_title}
                                    onInput={(e) => setFormData("section_one_title", e.currentTarget.value)}
                                />
                                <TextEditor 
                                    label="Section One Description"
                                    value={formData.section_one_description.p}
                                    onChange={(e) => setFormData("section_one_description", "p", e)}
                                />
                                <TextInput
                                    label="Section Two Title"
                                    value={formData.section_two_title}
                                    onInput={(e) => setFormData("section_two_title", e.currentTarget.value)}
                                />
                                <TextEditor 
                                    label="Section Two Description"
                                    value={formData.section_two_description.p}
                                    onChange={(e) => setFormData("section_two_description", "p", e)}
                                />
                                <TextInput
                                    label="Section Three Title"
                                    value={formData.section_three_title}
                                    onInput={(e) => setFormData("section_three_title", e.currentTarget.value)}
                                />
                                <TextEditor 
                                    label="Section Three Description"
                                    value={formData.section_three_description.p}
                                    onChange={(e) => setFormData("section_three_description", "p", e)}
                                />
                                <TextInput
                                    label="Section Four Title"
                                    value={formData.section_four_title}
                                    onInput={(e) => setFormData("section_four_title", e.currentTarget.value)}
                                />
                                <TextEditor 
                                    label="Section Four Description"
                                    value={formData.section_four_description.p}
                                    onChange={(e) => setFormData("section_four_description", "p", e)}
                                />
                                <TextInput
                                    label="Section Five Title"
                                    value={formData.section_five_title}
                                    onInput={(e) => setFormData("section_five_title", e.currentTarget.value)}
                                />
                                <TextEditor 
                                    label="Section Five Description"
                                    value={formData.section_five_description.p}
                                    onChange={(e) => setFormData("section_five_description", "p", e)}
                                />
                                <TextInput
                                    label="Section Six Title"
                                    value={formData.section_six_title}
                                    onInput={(e) => setFormData("section_six_title", e.currentTarget.value)}
                                />
                                <TextEditor 
                                    label="Section Six Description"
                                    value={formData.section_six_description.p}
                                    onChange={(e) => setFormData("section_six_description", "p", e)}
                                />
                            </div>
                            <div class="h-[50px] w-full flex justify-end items-center gap-4 px-4">
                                <PrimaryButton
                                    text="Delete"
                                    type="button"
                                    onClick={resetForm}
                                    class="bg-primary text-sm text-white h-[35px] w-[100px] rounded-sm font-bold"
                                />
                                <PrimaryButton
                                    text={isUpdating() ? "Saving..." : "Save"}
                                    type="submit"
                                    onClick={() => handleSubmit}
                                    class="bg-transparent border h-[35px] w-[100px] rounded-sm font-bold text-sm"
                                />
                            </div>
                        </form>
                    </div>
                }
            />
        </div>
    );
}

export default HomePage;