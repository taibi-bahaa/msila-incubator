export const LATEST_POSTS_QUERY = /* GraphQL */ `
  query LatestPosts($first: Int = 6) {
    posts(first: $first) {
      nodes {
        id
        title
        slug
        excerpt
        date
      }
    }
  }
`;
