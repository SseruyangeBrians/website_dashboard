import Layout from "./core/Layout";
import {Router, Route} from "@solidjs/router";
import HomePage from "./features/dashboard/components/reusablepages/HomePage";
import Testimonials from "./features/dashboard/components/reusabletable2/Testimonial";

function App() {
  return (
  <Router root={Layout}>
    <Route 
      path="/" 
      component={HomePage} 
    />
    <Route 
      path="/testimonials" 
      component={Testimonials} 
    />
  </Router>
  );
};

export default App;

