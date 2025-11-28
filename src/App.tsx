import Layout from "./core/Layout";
import {Router, Route} from "@solidjs/router";

function App() {
  return (
  <Router root={Layout}>
    <Route 
      path="/" 
      component={() => <div class="text-black">HOME PAGE</div>} 
    />
    <Route 
      path="/about-us" 
      component={() => <div>About Us page here</div>} 
    />
  </Router>
  );
};

export default App;

