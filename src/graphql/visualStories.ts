export const QUERY_VISUAL_STORIES = ({
  categoryId,
  lang,
}: {
  categoryId?: string;
  lang: string;
}) => `
  query VisualStories($limit: Int, $page: Int, $sort: String) {
    VisualStories(
      where: { 
        status: { equals: published } 
        language: { equals: ${lang} },
        ${categoryId ? `categoryId: { equals: "${categoryId}" }` : ''}  
      }, 
      sort: $sort, 
      limit: $limit, 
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
          height
          width
          sizes {
            hd {
              url
            }
            sd {
              url
            }
          }
        }
      }
      totalDocs
    }
  }
`;

export const QUERY_SINGLE_VISUAL_STORY = `
  query VisualStory($slug: String) {
    VisualStories(where: { slug: { equals: $slug } }) {
      docs {
        id
        title
        slug
        content
        thumbnail {
          alt
          url
        }
        mediaItems {
          id
          media {
            alt
            url
          }
          title
          caption
        }
        createdAt
        meta {
          title
          description
          keywords
          image {
            url
          }
        }
      }
    }
  }

`;
