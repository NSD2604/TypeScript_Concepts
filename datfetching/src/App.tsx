import { get } from "./util/http.ts";

import BlogPosts, { BlogPost } from "./components/BlogPosts.tsx";
import { ReactNode, useEffect, useState } from "react";
import fetchingImg from './assets/data-fetching.png'
import ErrorMessage from "./components/ErrorMessage.tsx";

type RawDataBlogPost = {
  id: number,
  useId: number,
  title: string,
  body: string
}
function App() {
  const [fetchedPosts, setFetchedPosts] = useState<BlogPost[]>();
  const [isFetching, setIsFetching] = useState<boolean>(false)
  const [errordata, setError] = useState<string>()

  useEffect(() => {
    async function fetcheddataPosts() {
      setIsFetching(true);
      try {
        const data = (await get('https://jsonplaceholder.typicode.com/posts')) as RawDataBlogPost[];

        const blogPost: BlogPost[] = data.map(rawPost => {
          return {
            id: rawPost.id,
            title: rawPost.title,
            text: rawPost.body
          }
        });
        setFetchedPosts(blogPost);
      } catch (e) {
        if (e instanceof Error) {
          setError(e.message)
        }

      }

      setIsFetching(false);

    }
    fetcheddataPosts();
  }

    , [])

  let content: ReactNode;
  if (fetchedPosts) {
    content = <BlogPosts posts={fetchedPosts} />
  }
  if (isFetching) {
    content = <p id="loading-fallback">Fetching posts....</p>
  }
  if (errordata) {
    content = <ErrorMessage text={errordata} />
  }

  return <main>
    <img src={fetchingImg} alt='AN image regarding the blog' />
    {content}
  </main>;
}

export default App;
