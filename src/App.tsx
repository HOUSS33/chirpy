import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { posts } from "./data/seed";

function App() {
  return (
    <>
      <Header />
      <Feed posts={posts} />
    </>
  );
}

export default App;
