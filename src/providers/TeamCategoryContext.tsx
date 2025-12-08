import { createContext, createSignal, type ParentProps, createEffect } from "solid-js";
import type { TeamCategoryModel } from "../types/types";
import { useQuery } from "@tanstack/solid-query";


interface TeamCategoryContextType {
  teamCategories: () => TeamCategoryModel[];
  setTeamCategories: (value: TeamCategoryModel[]) => void;
}

export const TeamCategoryContext = createContext<TeamCategoryContextType>();

export function TeamCategoryProvider(props: ParentProps){
    const [teamCategories, setTeamCategories] = createSignal<TeamCategoryModel[]>([]);

    const teamCategoryId = useQuery(() => ({
        queryKey:["team-category"],
        queryFn: async ():Promise<TeamCategoryModel[]> => {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/team_category`)
        const json = await res.json();

        return json.data || json;
        }
    }));

    createEffect(() => {
        if(teamCategoryId.isSuccess && teamCategoryId.data){
            console.log("????????", teamCategoryId.data)
            setTeamCategories(teamCategoryId.data)
        }
    })

    const store = {teamCategories, setTeamCategories}

    return(
        <TeamCategoryContext.Provider value={store}>
            {props.children}
        </TeamCategoryContext.Provider>
    );
}