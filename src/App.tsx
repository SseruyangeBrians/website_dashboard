import Layout from "./core/Layout";
import { Router, Route } from "@solidjs/router";
import HomePage from "./shared/reusablepages/HomePage";
import Testimonials from "./shared/components/reusabletable2/Testimonial";
import AboutUs from "./features/dashboard/pages/aboutUs/AboutUs";

function App() {
  return (
    <Router root={Layout}>
      <Route path="/" component={HomePage} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/about-us" component={AboutUs} />
    </Router>
  );
}

export default App;
