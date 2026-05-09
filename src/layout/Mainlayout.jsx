import { Component } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export class Mainlayout extends Component {
  render() {
    return (
      <div>
        <Header />

        <main className="min-h-screen">
          <Outlet />
        </main>

        <Footer />
      </div>
    );
  }
}

export default Mainlayout;
