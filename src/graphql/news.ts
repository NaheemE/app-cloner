export const NEWS = ({
  categoryId,
  subCategoryId,
  isTrending,
  language,
}: {
  categoryId?: string;
  subCategoryId?: string;
  isTrending?: boolean;
  language?: string;
}): string => {
  return `
  query News($limit: Int, $sort: String, $page: Int) {
    allNews(
      where: {
        status: { equals: published },
        ${categoryId ? `categoryId: { equals: "${categoryId}" }` : ''}
        ${subCategoryId ? `subCategoryId: { equals: "${subCategoryId}" }` : ''}
        ${isTrending !== undefined ? `isTrending: { equals: ${isTrending} }` : ''}
        ${language !== undefined ? `language: { equals: ${language} }` : ''}
      },
      limit: $limit,
      sort: $sort,
      page: $page,
    ) {
      docs {
        id
        slug
        title
        summary
        isTrending
        image {
          alt
          url
          filename
          height
          width
          sizes {
            md {
              url
              filename
            }
            sd {
              url
              filename
            }
            ld {
              url
              filename
            }
          }
        }
        categoryId {
          name
          slug
        }
        subCategoryId {
          name
          slug
        }
        publishedAt
        focusPosition
        isInPrint
        isLiveNews
      }
      totalDocs
    }
  }`;
};

export const NEWS_WITH_BYLINE = ({
  categoryId,
  subCategoryId,
  isTrending,
  language,
}: {
  categoryId?: string;
  subCategoryId?: string;
  isTrending?: boolean;
  language?: string;
}): string => {
  return `
  query News($limit: Int, $sort: String) {
    allNews(
      where: {
        status: { equals: published },
        ${categoryId ? `categoryId: { equals: "${categoryId}" }` : ''}
        ${subCategoryId ? `subCategoryId: { equals: "${subCategoryId}" }` : ''}
        ${isTrending !== undefined ? `isTrending: { equals: ${isTrending} }` : ''}
        ${language !== undefined ? `language: { equals: ${language} }` : ''}
      },
      limit: $limit,
      sort: $sort
    ) {
      docs {
        id
        slug
        title
        summary
        isTrending
        image {
          alt
          url
          filename
          height
          width
          sizes {
            md {
              url
              filename
            }
            sd {
              url
              filename
            }
            ld {
              url
              filename
            }
          }
        }
        categoryId {
          name
          slug
        }
        subCategoryId {
          name
          slug
        }
        publishedAt
        focusPosition
        byline{
          image{
              filename
          }
          name
        }
        isInPrint
        isLiveNews
      }
    }
  }`;
};
