import Layout from "./core/Layout";
import { Router, Route } from "@solidjs/router";

import Testimonials from "./shared/components/reusabletable2/Testimonial";
import HomePage from "./features/home_page/HomePage";
import AboutUs from "./features/aboutUs/AboutUs";
import Service from "./features/service/Service";

function App() {
  return (
    <Router root={Layout}>
      <Route path="/" component={HomePage} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/about-us" component={AboutUs} />
      <Route path="/service" component={Service} />
    </Router>
  );
}

export default App;
