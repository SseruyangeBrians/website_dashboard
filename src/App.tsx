import Layout from "./core/Layout";
import { Router, Route } from "@solidjs/router";

import Testimonials from "./shared/components/reusabletable2/Testimonial";
import HomePage from "./features/home_page/HomePage";
import ServicePage from "./features/servicePage/ServicePage";

function App() {
  return (
    <Router root={Layout}>
      <Route path="/" component={HomePage} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/servicepage" component={ServicePage} />
    </Router>
  );
}

export default App;
