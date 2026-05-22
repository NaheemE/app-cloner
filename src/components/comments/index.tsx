import { Text, View, Pressable, TextInput, Image, ActivityIndicator } from 'react-native';
import { useEffect, useState } from 'react';
import { vs } from '@src/utils/scale';
import { Dropdown } from 'react-native-element-dropdown';
import { ArticleCommentType, ArticleType } from '@src/types/article';
import { fetchNewsComments, postNewsComment } from '@src/services/newsService';
import { timeAgo } from '@src/utils/timeAgo';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { getToken } from '@src/utils/helpers';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useStyles';
import SendIcon from '@src/assets/icons/send.svg';
import { loginAlert } from '@src/utils/loginAlert';
import { useTranslation } from 'react-i18next';
const logo = require('@src/assets/imgs/block.png');

interface ArticleDetailCommentSectionProps {
  article: ArticleType;
}

const ArticleDetailCommentSection = ({ article }: ArticleDetailCommentSectionProps) => {
  const [comments, setComments] = useState<ArticleCommentType[]>([]);
  const [filters, setFilters] = useState({
    sortBy: 'latest',
    limit: 10,
    page: 1,
  });
  const [isFetching, setIsFetching] = useState(false);
  const [totalDocs, setTotalDocs] = useState<number>(0);
  const { t } = useTranslation();
  const styles = useStyles();

  const dropdata = [
    {
      label: t('LATEST'),
      value: 'latest',
    },
    {
      label: t('OLDEST'),
      value: 'oldest',
    },
  ];

  const fetchComments = async () => {
    try {
      setIsFetching(true);
      const response = await fetchNewsComments({
        newsId: article?.id,
        limit: filters.limit,
        page: filters.page,
        sortBy: filters.sortBy,
      });
      setIsFetching(false);
      if (filters.page === 1) {
        setComments(response.comments);
      } else {
        setComments((prev) => [...prev, ...response.comments]);
      }
      setTotalDocs(response?.totalDocs || 0);
    } catch (err) {
      setIsFetching(false);
    }
  };

  const handleLoadMore = () => {
    setFilters((prev) => ({
      ...prev,
      page: prev.page + 1,
    }));
  };

  useEffect(() => {
    fetchComments();
  }, [filters]);

  const showLoadMore = comments.length < (totalDocs || 0);

  return (
    <View style={styles.commentSectionContainer}>
      <View style={styles.topSectionContainer}>
        <Text style={styles.countText}>
          {totalDocs || 0} {t('COMMENTS')}
        </Text>
        {/* <View style={styles.dropContainer}>
          <Text style={styles.sortText}>{t('SORT_BY')}</Text>
          <Dropdown
            style={styles.dropdown}
            data={dropdata}
            labelField="label"
            valueField="value"
            selectedTextStyle={styles.textStyle}
            itemTextStyle={styles.textStyle}
            value={filters.sortBy}
            onChange={(item) => {
              setComments([]);
              setFilters((prev) => ({
                ...prev,
                sortBy: item.value,
              }));
            }}
          />
        </View> */}
      </View>

      <CommentInputBox
        newsId={article?.id}
        parentComment={null}
        setComments={setComments}
        fetchComments={fetchComments}
      />

      <View>
        {comments.map((comment, index) => (
          <Comment key={index} comment={comment} setComments={setComments} />
        ))}
      </View>

      {showLoadMore && (
        <Pressable onPress={handleLoadMore} disabled={isFetching}>
          <Text style={styles.loadMoreText}>
            {isFetching ? 'Loading...' : 'Load More Comments'}
          </Text>
        </Pressable>
      )}
    </View>
  );
};

const addReplyToComments = (
  comments: ArticleCommentType[],
  newReply: ArticleCommentType,
): ArticleCommentType[] => {
  return comments.map((comment) => {
    if (comment?.id === newReply?.parentComment) {
      return {
        ...comment,
        replyComments: [...(comment?.replyComments || []), newReply],
      };
    }
    if (comment?.replyComments && comment?.replyComments?.length) {
      return {
        ...comment,
        replyComments: addReplyToComments(comment.replyComments, newReply),
      };
    }
    return comment;
  });
};

const CommentInputBox = ({
  newsId,
  parentComment,
  setComments,
  closeInput = () => {},
  fetchComments,
}: {
  newsId: string;
  parentComment: ArticleCommentType | null;
  setComments: React.Dispatch<React.SetStateAction<ArticleCommentType[]>>;
  closeInput?: () => void;
  fetchComments: () => void;
}) => {
  const styles = useStyles();
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState<boolean>(false);
  const { colors } = useTheme() as CustomTheme;
  const { t } = useTranslation();

  const submitComment = async (newComment: {
    newsId: string;
    comment: string;
    parentComment?: string;
  }) => {
    const user = await getToken();
    if (user) {
      try {
        setLoading(true);
        const response = await postNewsComment(newComment);
        if (newComment?.parentComment) {
          setComments((prevComments) => addReplyToComments(prevComments, response?.comment));
        } else {
          setComments((prev) => [response?.comment, ...prev]);
        }
        formik.resetForm();
        closeInput();
        fetchComments();
      } catch (error: any) {
        setFormError(error.message);
      } finally {
        setLoading(false);
      }
    } else {
      loginAlert();
    }
  };

  const formik = useFormik({
    initialValues: {
      comment: '',
    },
    validationSchema: Yup.object({
      comment: Yup.string().trim().required('Comment is required!'),
    }),
    onSubmit: (values) => {
      setFormError('');
      submitComment({
        newsId,
        comment: values.comment,
        parentComment: parentComment?.id,
      });
    },
  });

  return (
    <View>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder={t('ADD_COMMENT')}
          value={formik.values.comment || ''}
          onChangeText={formik.handleChange('comment')}
          placeholderTextColor={colors.placeHolder}
          multiline
          style={styles.inputStyle}
        />
        <Pressable
          disabled={loading}
          onPress={() => {
            formik.handleSubmit();
          }}
          style={styles.sendIconContainer}
        >
          {loading ? (
            <ActivityIndicator size={'small'} color={colors.primaryBlue} />
          ) : (
            <SendIcon width={vs(20)} height={vs(20)} />
          )}
        </Pressable>
      </View>
      {((formik?.touched?.comment && Boolean(formik?.errors?.comment)) || formError) && (
        <Text style={styles.errText}>{formik.errors.comment || formError}</Text>
      )}
    </View>
  );
};

const Comment = ({
  comment,
  setComments,
}: {
  comment: ArticleCommentType;
  setComments: React.Dispatch<React.SetStateAction<ArticleCommentType[]>>;
}) => {
  const { t } = useTranslation();
  const styles = useStyles();
  const [isCommentInputOpen, setIsCommentInputOpen] = useState(false);
  const closeInput = () => {
    setIsCommentInputOpen(false);
  };

  return (
    <View style={{ marginTop: vs(10), paddingRight: vs(5) }}>
      <View style={{ flexDirection: 'row' }}>
        <Image source={logo} style={styles.image} resizeMode="cover" />
        <View style={{ marginLeft: vs(10) }}>
          <View style={styles.userNameContainer}>
            <Text style={styles.userNameText}>{comment?.user?.fullName}</Text>
          </View>
          <Text style={styles.commentBodyText}>{comment?.comment}</Text>
          <View style={styles.replySection}>
            <Pressable onPress={() => setIsCommentInputOpen(!isCommentInputOpen)}>
              <Text style={styles.replyText}>{t('REPLY')}</Text>
            </Pressable>
            <Text style={styles.timeText}>{timeAgo(comment?.createdAt)}</Text>
          </View>
        </View>
      </View>
      {isCommentInputOpen && (
        <CommentInputBox
          newsId={comment?.newsId}
          parentComment={comment}
          setComments={setComments}
          closeInput={closeInput}
        />
      )}
      {comment?.replyComments?.length > 0 &&
        comment?.replyComments?.map((replyComment, index) => (
          <View key={index} style={styles.commentWrapper}>
            <Comment key={index} comment={replyComment} setComments={setComments} />
          </View>
        ))}
    </View>
  );
};
export default ArticleDetailCommentSection;
