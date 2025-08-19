import Article from "./Article";
import Header from "./Header";
import Main from "./Main";
import Menu from "./Menu";
import Navigation from "./Navigation";

function tong() {
  return (
    <div>
      <Header />
      <Navigation />
      <div id="duoi">
        <Menu />
        <Main />
        <Article />
      </div>
    </div>
  );
}

export default tong;
