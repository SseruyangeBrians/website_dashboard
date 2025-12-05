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
import TeamCategory from "./features/teamCategory/TeamCategory";
import PageType from "./features/pageType/PageType";
import Jobs from "./features/jobs/Jobs";
import Questions from "./features/questions/Questions";
import PartnerLogo from "./features/partnerLogo/PartnerLogo";
import BackgroundImages from "./features/backgroundImages/BackgroundImages";
import Profile from "./features/profile/Profile";

function App() {
  return (
    <Router root={Layout}>
      <Route path="/" component={HomePage} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/servicepage" component={ServicePage} />
      <Route path="/storyline" component={StoryLine} />
      <Route path="/team" component={TeamPage} />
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
  );
}

export default App;
