export const SHORTS = ({ lang }: { lang: string }) => `
query Shorts($limit: Int, $sort: String) {
    Shorts(
    where: {
     status: { equals: published },
     language: { equals: ${lang} },
    }, limit: $limit, sort: $sort) {
      docs {
        id
        title
        slug
        thumbnail {
          alt
          url
          height
          width
        }
           video {
          url
          hlsPlaybackUrl
        }
        likes
      }
    }
  }
`;

export const SHORTS_BY_SLUG = `
  query Shorts($slug: String!) {
    Shorts(where: { slug: { equals: $slug } }) {
      docs {
        id
        title
        slug
        thumbnail {
          alt
          url
          height
          width
        }
        video {
          url
          hlsPlaybackUrl
        }
        likes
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
