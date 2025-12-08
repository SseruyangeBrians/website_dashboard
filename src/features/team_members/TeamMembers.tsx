import PrimaryButton from "../../shared/components/PrimaryButton";
import HydeTable from "../../shared/components/Table/HydeTable";
import {useQuery} from "@tanstack/solid-query";
import { createEffect, Show, createSignal, For, useContext } from "solid-js";
import { createStore } from "solid-js/store";
import HeroPopup from "../../shared/components/Popup/PopUp";
import TextInput from "../../shared/components/TextInput/TextInput";
import TextEditor from "../../shared/components/TextArea/TextArea";
import {CircleCheckBig} from "lucide-solid";
import type { TeamCategoryModel, TeamMember } from "../../types/types";
import Dropdown from "../../shared/components/Dropdown/Dropdown";
import { TeamCategoryContext } from "../../providers/TeamCategoryContext";

const TeamMembers = () => {
    const [isOpen, setIsOpen] = createSignal<boolean>(false);
    const [isAddMemberOpen, setIsAddMemberOpen] = createSignal<boolean>(false);
    const [isUpdating, setIsUpdating] = createSignal<boolean>(false);
    const [updateSuccessful, setUpdateSuccessful] = createSignal<boolean>(false);
    const [teamMembers, setTeamMembers] = createSignal<TeamMember[]>([]);
    const [teamCategories, setTeamCategories] = createSignal<TeamCategoryModel[]>([])

    const teamCategoryCTX = useContext(TeamCategoryContext);

    const teamMembersQuery = useQuery(()=>({
        queryKey:["team-member-data"],
        queryFn: async ():Promise<TeamMember[]> =>{
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/team_members`);
            const json = await res.json()
            return json.data || json
        }
    }));

    const [formData, setFormData] = createStore({
        "name": "",
        "position": "",
        "image_url": null as File | string | null,
        "facebook_url": "",
        "linked_in_url": "",
        "twitter_url": "",
        "team_category_id": 0
    });

    createEffect(() => {
        if (teamMembersQuery.isSuccess && teamMembersQuery.data) {
            setTeamMembers(teamMembersQuery.data);
        }
    });

    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();

        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/team_members`,{
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(formData)
        });

        if(!res.ok){
            alert("Member created successfully");
            setIsAddMemberOpen(false);
        }else{
            alert("An error occurred while creating member. Please try again")
        }

    }

    return(
        <div class="h-full w-full pt-2 px-4 flex flex-col">
            <div class="flex justify-end py-1">
                    <PrimaryButton
                        text="Add Team Member"
                        onClick={() => setIsAddMemberOpen(true)}
                        class="text-primary btn btn-sm bg-transparent border-none shadow-none underline"
                    />
            </div>
            <div class="overflow-x-auto">
                <table class="table">
                    <thead class="text-black bg-white">
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Position</th>
                            <th>Team Category</th>    
                            <th>Image Url</th>
                            <th>Facebook</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        <For each={teamMembers()}>
                            {(member) => <tr class="odd:bg-white even:bg-gray-100">
                                    <th>{member.id}</th>
                                    <td>{member.name}</td>
                                    <td>{member.position}</td>
                                    <td>{member.team_category_id}</td>
                                    <td>{member.image_url}</td>
                                    <td>{member.facebook_url}</td>
                                    <td>
                                        <PrimaryButton
                                            text="Edit"
                                            onClick={()=>{}}
                                            class="text-primary btn btn-sm bg-transparent border-none shadow-none underline"
                                        />
                                    </td>
                                </tr>
                            }
                        </For>
                    </tbody>
                </table>                
            </div>
            <HeroPopup
                open={isAddMemberOpen}
                setOpen={setIsOpen}
                children={  
                    <div class="card bg-white w-[500px] h-[500px] overflow-y-auto relative">
                        <form onSubmit={handleSubmit}>
                            <div class="h-[450px] w-full overflow-y-auto p-4">
                                <TextInput
                                    label="Name"
                                    onInput={(e)=>setFormData("name", e.currentTarget.value)}
                                    value={formData.name}
                                />
                                <p class="mb-2 text-sm font-semibold text-gray-500">Team Category</p>
                                <Dropdown
                                    options={(teamCategoryCTX?.teamCategories?.() ?? []).map(c => c.team_name)}
                                    placeholder="Team Category"
                                    onSelect={(val) => {
                                        const category = (teamCategoryCTX?.teamCategories?.() ?? []).find(c => c.team_name === val);
                                        setFormData("team_category_id", Number(category?.id) || 0);
                                    }}
                                />
                                <div class="h-[15px]"></div>
                                <TextInput
                                    label="Position"
                                    onInput={(e)=>setFormData("position", e.currentTarget.value)}
                                    value={formData.position}
                                />
                                <TextInput
                                    label="Facebook Url"
                                    onInput={(e) => setFormData("facebook_url", e.currentTarget.value)}
                                    value={formData.facebook_url}
                                />
                                <TextInput
                                    label="Twitter Url"
                                    onInput={(e) => setFormData("twitter_url", e.currentTarget.value)}
                                    value={formData.twitter_url}
                                />
                                <TextInput
                                    label="LinkedIn Url"
                                    onInput={(e) => setFormData("linked_in_url", e.currentTarget.value)}
                                    value={formData.linked_in_url}
                                />
                                <fieldset class="fieldset">
                                    <p class="text-gray-500 font-semibold text-base">Avatar</p>
                                    <input 
                                        type="file" 
                                        class="file-input bg-gray-200"
                                        onInput={(e) => {
                                            const files = (e.currentTarget as HTMLInputElement).files
                                            if(files && files.length > 0){
                                                setFormData("image_url", files[0]);
                                            }
                                        }}
                                    />
                                </fieldset>
                            </div>
                            <div class="h-[50px] w-full flex justify-end items-center gap-4 px-4">
                                <PrimaryButton
                                    onClick={() => setIsAddMemberOpen(false)}
                                    class="text-sm h-[35px] w-[100px] rounded-sm font-bold border"
                                    text="Cancel"
                                    type="button"
                                />
                                <PrimaryButton
                                    onClick={()=>{}}
                                    class="bg-primary text-sm text-white h-[35px] w-[100px] rounded-sm font-bold"
                                    text="Add"
                                    type="submit"
                                />
                            </div>
                        </form>
                    </div>
                }
            />
        </div>
    );
}

export default TeamMembers;