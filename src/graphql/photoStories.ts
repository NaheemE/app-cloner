export const QUERY_PHOTO_STORIES = ({
  categoryId,
  featured,
  lang,
}: {
  categoryId?: string;
  featured?: string;
  lang: string;
}) => `
  query PhotoStories($limit: Int, $page: Int, $sort: String) {
    PhotoStories(
      where: { 
        status: { equals: published }
        language: { equals: ${lang} },
        ${categoryId ? `categoryId: { equals: "${categoryId}" }` : ''}
        ${featured ? `id: { not_in: ["${featured}"] }` : ''}
      }
      sort: $sort
      limit: $limit
      page: $page
    ) {
      docs {
        id
        title
        slug
        content
        thumbnail {
          alt
          url
          sizes {
            hd {
              url
            }
            sd {
              url
            }
          }
        }
        createdAt
      }
      totalDocs
    }
  }
`;
