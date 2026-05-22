import {
  HorizontalLine,
  InteractionButtons,
  RelatedNews,
  SocialShareButtons,
  SocialSubscribe,
  TagsList,
} from '@src/components';
import Comments from '@src/components/comments';

interface ArticleFooterProps {
  article: any;
  quotes: any;
  isDarkMode: boolean;
  isBookmarked: boolean;
  isLiked: boolean;
  likeCount: number;
  tagIds: any[];
  navigation: any;
  handleBookmark: () => void;
  handleLike: () => void;
  shareToFacebook: (title: string) => void;
  shareToTwitter: (title: string) => void;
  shareToWhatsApp: (title: string) => void;
  handleShare: (title: string) => void;
  isPodcast?: boolean;
  linkCategory?: string;
  isInterview?: boolean;
}

export const ArticleFooter = ({
  article,
  quotes,
  isDarkMode,
  isBookmarked,
  isLiked,
  likeCount,
  tagIds,
  navigation,
  handleBookmark,
  handleLike,
  shareToFacebook,
  shareToTwitter,
  shareToWhatsApp,
  handleShare,
  isPodcast,
  linkCategory,
  isInterview,
}: ArticleFooterProps) => {
  return (
    <>
      <HorizontalLine />
      <SocialShareButtons
        isDarkMode={isDarkMode}
        onFacebookShare={() => shareToFacebook(quotes ? quotes?.author : article?.title)}
        onTwitterShare={() => shareToTwitter(quotes ? quotes?.author : article?.title)}
        onWhatsAppShare={() => shareToWhatsApp(quotes ? quotes?.author : article?.title)}
        onMoreShare={() => handleShare(quotes ? quotes?.author : article?.title)}
      />
      {!isPodcast && linkCategory !== 'podcasts' ? (
        <InteractionButtons
          isBookmarked={isBookmarked}
          isLiked={isLiked}
          likeCount={likeCount}
          articleLikes={article?.likes}
          quotesLikes={quotes?.likes}
          onBookmarkPress={handleBookmark}
          onLikePress={handleLike}
        />
      ) : null}
      <HorizontalLine />
      <TagsList
        tags={tagIds ?? []}
        onTagPress={(slug, name) =>
          navigation.push('TagNews', {
            slug,
            title: name,
          })
        }
      />
      {/* <SocialSubscribe /> */}
      {!quotes && (
        <>
          {!isInterview && <RelatedNews currentNewsSlug={article?.slug} />}
          <HorizontalLine />
          {article && !article?.interviewee && !isPodcast && linkCategory !== 'podcasts' && (
            <Comments article={article} />
          )}
        </>
      )}
    </>
  );
};
