export const QUERY_QUOTES = ({ lang }: { lang: string }) => `
  query getQuotes($limit: Int = 5, $sort: String) {
    Quotes(where: {
     language: { equals: ${lang} },
     status: { equals: published } }, limit: $limit, sort: $sort) {
      docs {
        author
        id
        image {
          alt
          url
        }
        position
        quote
        updatedAt
        slug
        title
      }
    }
  }
`;
