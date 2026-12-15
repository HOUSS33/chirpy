import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { SuggestionList } from "./components/SuggestionList";
import { posts, users } from "./data/seed";

function App() {
  return (
    <Layout header={<Header />} sidebar={<SuggestionList users={users} />}>
      <Feed posts={posts} />
    </Layout>
  );
}

export default App;
