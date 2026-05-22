export const QUERY_INTERVIEWS = ({ lang }: { lang: string }) => `
  query Interviews($limit: Int = 5, $sort: String) {
    Interviews(where: { status: { equals: published }, language: { equals: ${lang} } }, limit: $limit, sort: $sort) {
      docs {
        id
        image {
          alt
          url
          width
          height
        }
        title
        summary
        interviewee
        interviewer
        role
        updatedAt
        slug
      }
    }
  }
`;
