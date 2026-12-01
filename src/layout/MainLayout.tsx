import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import TopBar from "../components/layout/TopBar";
import type { ChildrenProp } from "../types/types";

function MainLayout({ children }: ChildrenProp) {
  return (
    <>
      <TopBar />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default MainLayout;
