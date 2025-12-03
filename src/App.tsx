import Layout from "./core/Layout";
import { Router, Route } from "@solidjs/router";

import Testimonials from "./shared/components/reusabletable2/Testimonial";
import HomePage from "./features/home_page/HomePage";
import StoryLine from "./features/storyline/StoryLine";

function App() {
  return (
    <Router root={Layout}>
      <Route path="/" component={HomePage} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/storyline" component={StoryLine} />
    </Router>
  );
}

export default App;
