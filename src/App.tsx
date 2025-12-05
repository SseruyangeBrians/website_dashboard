import Layout from "./core/Layout";
import { Router, Route } from "@solidjs/router";

import Testimonials from "./shared/components/reusabletable2/Testimonial";
import HomePage from "./features/home_page/HomePage";
import ServicePage from "./features/servicePage/ServicePage";
import StoryLine from "./features/storyline/StoryLine";
import TeamPage from "./features/teamPage/TeamPage";
import BlogPage from "./features/blogPage/BlogPage";
import ContactPage from "./features/contactPage/ContactPage";
import CareerPage from "./features/careerPage/CareerPage";
import AboutUs from "./features/aboutUs/AboutUs";
import Service from "./features/service/Service";
import TeamMembers from "./features/team_members/TeamMembers";
import { useQuery } from "@tanstack/solid-query";
import type { TeamCategoryModel } from "./types/types";
import { createEffect, useContext } from "solid-js";
import { TeamCategoryContext, TeamCategoryProvider } from "./providers/TeamCategoryContext";
import TeamCategory from "./features/teamCategory/TeamCategory";
import PageType from "./features/pageType/PageType";
import Jobs from "./features/jobs/Jobs";
import Questions from "./features/questions/Questions";
import PartnerLogo from "./features/partnerLogo/PartnerLogo";
import BackgroundImages from "./features/backgroundImages/BackgroundImages";
import Profile from "./features/profile/Profile";

function App() {
  const categoryCTX = useContext(TeamCategoryContext);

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
      categoryCTX?.setTeamCategories(teamCategoryId.data)
    }
  })

  return (
    <TeamCategoryProvider>
      <Router root={Layout}>
        <Route path="/" component={HomePage} />
        <Route path="/testimonials" component={Testimonials} />
        <Route path="/servicepage" component={ServicePage} />
        <Route path="/storyline" component={StoryLine} />
        <Route path="/team" component={TeamPage} />
        <Route path="/team-members" component={TeamMembers}/>
        <Route path="/blog" component={BlogPage} />
        <Route path="/contact-us" component={ContactPage} />
        <Route path="/careerPage" component={CareerPage} />
        <Route path="/about-us" component={AboutUs} />
        <Route path="/service" component={Service} />
        <Route path="/teamCategory" component={TeamCategory} />
        <Route path="/pagetype" component={PageType} />
        <Route path="/jobs" component={Jobs} />
        <Route path="/quuestions" component={Questions} />
        <Route path="/partnerLogo" component={PartnerLogo} />
        <Route path="/BackgroundImages" component={BackgroundImages} />
        <Route path="/profile" component={Profile} />
      </Router>
    </TeamCategoryProvider>
  );
}

export default App;
