import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { posts } from "./data/seed";

function App() {
  return (
    <Layout header={<Header />} sidebar={<p>Bientôt : qui suivre</p>}>
      <Feed posts={posts} />
    </Layout>
  );
}

export default App;
