import React, {useState, useRef, useEffect} from 'react';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import TextInput from '../../Custom/CustomTextInput';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Modal from 'react-native-modal';
import moment from 'moment/moment';
import Text from '../../Custom/CustomText';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Snackbar from 'react-native-snackbar';
import StarRating from 'react-native-star-rating-widget';
import Video from 'react-native-video';
import {FlatList} from 'react-native-gesture-handler';
import {useThemeAwareObject} from '../../Theme';
import Orientation from 'react-native-orientation-locker';
import {usePostMutation} from '../../Services';
import {useSelector} from 'react-redux';
import createStyle from './styles';
import {baseUrl} from '../../Constants';
import {ActivityIndicator} from 'react-native';
import {heightPercentageToDP} from 'react-native-responsive-screen';

const Videoplayer = ({navigation, route}) => {
  const styles = useThemeAwareObject(createStyle);
  const Token = useSelector(state => state.reducer.token);
  const Data = [
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
  ];

  useEffect(() => {
    handleCourse();
    return () => Orientation.lockToPortrait();
  }, []);

  //Apis

  const [favourites, favouriteResponse] = usePostMutation();
  const [removefavourites, remFavouriteResponse] = usePostMutation();
  const [Course, CourseResponse] = usePostMutation();
  const [CourseQuiz, CourseQuizResponse] = usePostMutation();
  const [CourseReview, CourseReviewResponse] = usePostMutation();

  //modals State

  const [isModal, setisModal] = useState(false);
  const [quizModal, setQuizModal] = useState(false);
  const [EndModal, setEndModal] = useState(false);
  const [showModal, setShowModal] = useState(true);
  const [courseCompleteModal, setcourseCompleteModal] = useState(false);

  //modals

  const handleModal = () => setisModal(!isModal);
  const handleEndModal = () => setEndModal(!EndModal);
  const handleReviewModal = () => setReviewModal(!reviewModal);
  const handlecourseCompleteModal = () =>
    setcourseCompleteModal(!courseCompleteModal);

  // Others State

  const [score, setScore] = useState(0);
  const [addedCourseFlag, setAdded] = useState();
  const [mcqIndex, setMcqIndex] = useState(0);
  const [LFC, setLFC] = useState(false);
  const [reviewModal, setReviewModal] = useState(false);
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [bgcolor, setbgcolor] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);
  const [playerState, setPlayerState] = useState(true);
  const [nextIcon, setNextIcon] = useState(false);
  const [data, setData] = useState();
  const [quiztime, setQuizTime] = useState([]);
  const [option, setOption] = useState([]);
  const [Lecture, setLecture] = useState('');
  const [buffer, setBuffer] = useState(false);
  const [iscompleted, setCompleted] = useState(false);
  const videoRef = useRef(null);

  //Video Player Functions

  const onSeeking = currentVideoTime => {
    setCurrentTime(currentVideoTime);
  };
  const onProgress = datas => {
    let time = moment.utc(currentTime * 1000).format('HH:mm:ss');
    if (time >= quiztime[mcqIndex] && showModal) {
      setOption(data?.questions[mcqIndex]?.options);
      setQuizModal(true);
      setShowModal(false);
      setPlayerState(true);
    }
    if (!buffer) {
      setCurrentTime(datas?.currentTime);
    }
  };
  const handleOrientation = orientation => {
    orientation === 'LANDSCAPE-LEFT' || orientation === 'LANDSCAPE-RIGHT'
      ? setFullScreen(true)
      : //  StatusBar.setHidden(true)
        setFullScreen(false);

    // setLandScape(!landScape);
  };
  const onPlaybackStateChanged = e => {
    if (e.isPlaying == true) {
      Orientation.lockToLandscape();
      setPlayerState(false);
    }
  };
  const End = () => {
    Orientation.lockToPortrait();
    handleEndModal();
  };
  const onBuffering = e => {
    e?.isBuffering == true ? setBuffer(true) : setBuffer(false);
  };

  // //Api Hitting
  const handleCourse = async () => {
    let url = 'get_student_course_detail';
    let method = 'POST';
    let data = {course_id: route.params.courseId};
    let token = Token;
    try {
      let Temp = await Course({url, method, body: data, token}).unwrap();
      if (Temp.status == 200) {
        setData(Temp?.data);
        setAdded(Temp?.data?.favuorite);
        setQuizTime(Temp?.data?.times);
        setLecture(Temp?.data?.courses?.lecture);
      } else {
        Snackbar.show({
          text: Temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  const handleQuiz = async Values => {
    setNextIcon(true);
    let url = 'attempt_quiz_question';
    let method = 'POST';
    let Data = {
      course_id: data?.courses?.id,
      question_id: Values.question,
      answered: Values.answer,
      score: Values.score,
    };
    let token = Token;
    try {
      let Temp = await CourseQuiz({url, method, body: Data, token}).unwrap();
      if (Temp.status == 200) {
      } else {
        Snackbar.show({
          text: Temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  const FavoriteList = async () => {
    let url = 'add_favourite_course';
    let method = 'POST';
    let token = Token;
    let Data = {course_id: data?.courses?.id};
    try {
      let Temp = await favourites({url, method, body: Data, token}).unwrap();
      if (Temp.status == 200) {
        handleModal();
        setAdded(true);
      } else {
        Snackbar.show({
          text: Temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  const RemoveFavourite = async () => {
    let url = 'remove_favourite_course';
    let method = 'POST';
    let token = Token;
    let Data = {course_id: data?.courses?.id};
    try {
      let Temp = await removefavourites({
        url,
        method,
        body: Data,
        token,
      }).unwrap();
      if (Temp.status == 200) {
        handleModal();
        setAdded(false);
      } else {
        Snackbar.show({
          text: Temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  const handleReview = async () => {
    let url = 'mark_complete_course';
    let method = 'POST';
    let datas = {
      course_id: data?.courses?.id,
      rating: rating,
      description: description,
    };
    let token = Token;
    try {
      let Temp = await CourseReview({url, method, body: datas, token}).unwrap();
      if (Temp.status == 200) {
        handleReviewModal(false);
        setCompleted(true);
        handlecourseCompleteModal();
      } else {
        Snackbar.show({
          text: Temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };

  //All Use-Effects
  useEffect(() => {
    Orientation.addOrientationListener(handleOrientation);
    return () => {
      Orientation.removeOrientationListener(handleOrientation);
    };
  }, []);
  return (
    <>
      {favouriteResponse?.isLoading ||
      remFavouriteResponse?.isLoading ||
      CourseResponse?.isLoading ||
      CourseReviewResponse?.isLoading ? (
        <ActivityIndicator
          size={'large'}
          style={{marginTop: heightPercentageToDP(50)}}
          color={styles.indicatorColor}
        />
      ) : (
        <View style={styles.mainContainer}>
          {/* videoComponent */}
          <Video
            source={{
              uri: baseUrl?.base + data?.courses?.video,
            }}
            style={fullScreen ? styles.landScape : styles.videoPlayer}
            onBuffer={e => {
              onBuffering(e);
            }} // Callback when remote video is buffering
            resizeMode="cover"
            controls={true}
            minLoadRetryCount={3}
            ref={ref => (videoRef.current = ref)}
            paused={playerState}
            playInBackground={false}
            fullscreen={true}
            onProgress={onProgress}
            onEnd={End}
            hideShutterView={true}
            onSeek={onSeeking}
            onPlaybackStateChanged={e => {
              onPlaybackStateChanged(e);
            }}
          />
          {fullScreen && (
            <TouchableOpacity
              onPress={() => {
                Orientation.lockToPortrait();
                setFullScreen(false);
                setPlayerState(true);
              }}
              style={styles.backIconView}>
              <Ionicons name="ios-chevron-back" style={styles.backicon} />
            </TouchableOpacity>
          )}
          {buffer == true ? (
            <View
              style={
                fullScreen ? styles.landScapeIndicator : styles.potraitIndicator
              }>
              <ActivityIndicator size={'large'} color={styles.indicatorColor} />
            </View>
          ) : null}
          <View style={styles.pointsView}>
            <Ionicons name="ios-podium-sharp" style={styles.pointsIcon} />
            <Text
              style={{alignSelf: 'center', marginLeft: 5, color: '#D21312'}}>
              {score}
            </Text>
          </View>
          {fullScreen && (
            <Modal style={styles.quizModal} isVisible={quizModal}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.modalTopRow}>
                  <Text style={styles.question}>
                    Question:{' '}
                    <Text style={styles.questionStatement}>
                      {data?.questions[mcqIndex]?.title}
                    </Text>
                  </Text>
                  {nextIcon && (
                    <TouchableOpacity
                      onPress={() => {
                        setbgcolor(false);
                        setMcqIndex(mcqIndex + 1);
                        setQuizModal(false);
                        setPlayerState(false);
                        setShowModal(true);
                      }}
                      style={styles.nextView}>
                      <Ionicons
                        name="md-chevron-forward"
                        style={styles.nextIcon}
                      />
                    </TouchableOpacity>
                  )}
                </View>
                <FlatList
                  data={option}
                  ListEmptyComponent={<Text>Empty </Text>}
                  contentContainerStyle={{marginTop: heightPercentageToDP(3)}}
                  renderItem={({item}) => {
                    return (
                      <TouchableOpacity
                        onPress={() => {
                          // setMcqIndex(mcqIndex + 1);
                          item?.correct
                            ? [
                                setScore(
                                  score +
                                    parseInt(data?.questions[mcqIndex]?.score),
                                ),
                                ((temp = true),
                                (SingleScore = parseInt(
                                  data?.questions[mcqIndex]?.score,
                                ))),
                              ]
                            : [((temp = false), (SingleScore = 0))];

                          setbgcolor(true);
                          let Values = {
                            question: item.question_id,
                            score: SingleScore,
                            answer: temp,
                          };
                          handleQuiz(Values);
                        }}
                        style={[
                          styles.options,
                          bgcolor
                            ? item?.correct
                              ? {backgroundColor: styles.greenColor}
                              : {backgroundColor: styles.redColor}
                            : {backgroundColor: styles.whiteColor},
                        ]}>
                        <View style={styles.textView}>
                          <Text style={styles.optionText}>{item.title}</Text>
                        </View>
                        {/* <View style={styles.checkView}>
                      {bgcolor ? (
                        <Ionicons
                          name="md-checkmark"
                          style={styles.checkIcon}
                        />
                      ) : (
                        <Ionicons
                          name="md-close-outline"
                          style={styles.checkIcon}
                        />
                      )}
                    </View> */}
                      </TouchableOpacity>
                    );
                  }}
                />
              </ScrollView>
            </Modal>
          )}
          <View style={styles.infoBackView}>
            <View style={styles.infoDataContainer}>
              <View style={styles.infoView}>
                <Ionicons name="person-outline" style={styles.personIcon} />
                <Text numberOfLines={1} style={styles.instructorName}>
                  {data?.courses?.creator?.full_name}
                </Text>
              </View>
              <Text numberOfLines={1} style={styles.courseTitle}>
                {data?.courses?.title}
              </Text>
              <View style={styles.containerCourseTimeView}>
                <View style={styles.timeView}>
                  <FontAwesome5
                    name="clock"
                    size={20}
                    style={styles.courseClock}
                  />
                  <Text style={styles.courseTime}>
                    {data?.courses?.playing_time}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('LeaderBoard', {
                      courseId: data?.courses?.id,
                    })
                  }>
                  <Ionicons name="md-stats-chart" style={styles.leaderBoard} />
                </TouchableOpacity>
              </View>

              <View style={styles.containerLFC}>
                <View>
                  <TouchableOpacity
                    disabled={!LFC}
                    onPress={() => setLFC(!LFC)}
                    style={styles.iconView}>
                    <Ionicons name="folder" style={styles.icons} />
                    <Text style={styles.iconText}>Intro</Text>
                  </TouchableOpacity>
                </View>
                {/* <TouchableOpacity
                  disabled={LFC}
                  onPress={() => setLFC(!LFC)}
                  style={styles.iconView}>
                  <Ionicons name="file-tray" style={styles.icons} />
                  <Text style={styles.iconText}>Lectures</Text>
                </TouchableOpacity> */}
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('Chat', {
                      username: data?.courses?.creator?.full_name,
                      id: data?.courses?.creator?.id,
                    })
                  }
                  style={styles.iconView}>
                  <Ionicons name="paper-plane" style={styles.icons} />

                  <Text style={styles.iconText}>Chat</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.descriptionScrollView}>
            {!LFC && (
              <Text style={styles.descriptionText}>
                {data?.courses?.description}
              </Text>
            )}

            {LFC && (
              <FlatList
                style={styles.flatList}
                ListEmptyComponent={() => (
                  <View style={styles.emptyView}>
                    <Image
                      style={styles.image}
                      source={require('../../../assets/images/Favourite.png')}
                    />
                    <Text style={styles.emptyText}>No lecture Found</Text>
                  </View>
                )}
                data={Data}
                renderItem={({item}) => {
                  return (
                    <TouchableOpacity style={styles.pdfView}>
                      <View style={styles.pdfImageView}>
                        <Image
                          resizeMode={'contain'}
                          source={{
                            uri: baseUrl.base + item.file,
                          }}
                          style={styles.pdfImage}
                        />
                      </View>
                      <View style={styles.pdfTextView}>
                        <Text style={styles.pdfHeading}>{item.heading} </Text>
                        <Text style={styles.writerName}>{item.name}</Text>
                      </View>
                      <Ionicons
                        name="ios-ellipsis-horizontal"
                        style={styles.more}
                      />
                    </TouchableOpacity>
                  );
                }}
              />
            )}
          </ScrollView>
          {CourseResponse?.isLoading ? (
            <ActivityIndicator color={styles.indicatorColor} size="large" />
          ) : (
            <View style={styles.footer}>
              {addedCourseFlag ? (
                <TouchableOpacity
                  style={[
                    styles.favoriteButton,
                    {backgroundColor: '#D21312', borderColor: '#D21312'},
                  ]}
                  onPress={() => {
                    RemoveFavourite();
                  }}>
                  <Text style={[styles.favoriteText, {color: 'white'}]}>
                    Remove From Favourite
                  </Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.favoriteButton}
                  onPress={() => {
                    FavoriteList();
                  }}>
                  <Text style={styles.favoriteText}>Add to Favourite</Text>
                </TouchableOpacity>
              )}
              {data?.student_courses?.status == 'completed' ||
              iscompleted == true ? (
                <TouchableOpacity
                  disabled
                  onPress={() => handleReviewModal()}
                  style={[
                    styles.watchNowButton,
                    {backgroundColor: '#03C988', borderColor: '#03C988'},
                  ]}>
                  <Text style={styles.watchNowText}>Completed</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => handleReviewModal()}
                  style={styles.watchNowButton}>
                  <Text style={styles.watchNowText}>Complete</Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          {/* Add & Remove Favourite Modal */}

          <Modal onBackButtonPress={handleModal} isVisible={isModal}>
            <View style={styles.modal}>
              <View style={styles.insideModalView}>
                <Image
                  style={styles.modalImage}
                  source={require('../../../assets/images/Success.png')}
                />
                <Text style={[styles.modalTextheading, {color: '#03C988'}]}>
                  Success!
                </Text>
                {!addedCourseFlag ? (
                  <Text style={styles.modalText}>
                    Course remove from your Favourite List
                  </Text>
                ) : (
                  <Text style={styles.modalText}>
                    Course Add to your Favourite List
                  </Text>
                )}
              </View>

              <TouchableOpacity
                style={styles.modalButton}
                onPress={handleModal}>
                <Text style={styles.buttonTxt}>Ok</Text>
              </TouchableOpacity>
            </View>
          </Modal>

          {/* FeedbackModal */}

          <Modal onBackButtonPress={handleReviewModal} isVisible={reviewModal}>
            <View style={styles.reviewmodal}>
              <View style={styles.insideModalView}>
                <Text style={styles.modalTextheading}>Feedback!</Text>
                <StarRating
                  style={styles.ratings}
                  color={styles.starColors.color}
                  starSize={styles.starColors.fontSize}
                  rating={rating}
                  onChange={setRating}
                />
                <TextInput
                  scrollEnabled={true}
                  multiline={true}
                  onChangeText={setDescription}
                  placeholder={'We`d love to hear your feedback'}
                  placeholderTextColor={styles.placeholderTextColor}
                  textContainer={styles.textInputView}
                  style={styles.feedbackInput}
                />
              </View>

              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => handleReview()}>
                <Text style={styles.buttonTxt}>Submit</Text>
              </TouchableOpacity>
            </View>
          </Modal>

          {/* VideoComplete & courseComplete Modal  */}

          <Modal onBackButtonPress={handleEndModal} isVisible={EndModal}>
            <View style={styles.modal}>
              <View style={styles.insideModalView}>
                <Image
                  style={styles.modalImage}
                  source={require('../../../assets/images/Success.png')}
                />
                <Text style={[styles.modalTextheading, {color: '#03C988'}]}>
                  Success!
                </Text>
                <Text style={styles.modalText}>
                  You completed this video Please Enroll others!
                </Text>
              </View>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() =>
                  navigation.navigate('LeaderBoard', {
                    courseId: data?.courses?.id,
                  })
                }>
                <Text style={styles.buttonTxt}>Ok</Text>
              </TouchableOpacity>
            </View>
          </Modal>

          {/* courseComplete Modal  */}
          <Modal
            onBackButtonPress={handlecourseCompleteModal}
            isVisible={courseCompleteModal}>
            <View style={styles.modal}>
              <View style={styles.insideModalView}>
                <Image
                  style={styles.modalImage}
                  source={require('../../../assets/images/Success.png')}
                />
                <Text style={[styles.modalTextheading, {color: '#03C988'}]}>
                  Success!
                </Text>
                <Text style={styles.modalText}>
                  You completed this Course Please Enroll others!
                </Text>
              </View>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => handlecourseCompleteModal()}>
                <Text style={styles.buttonTxt}>Ok</Text>
              </TouchableOpacity>
            </View>
          </Modal>
        </View>
      )}
    </>
  );
};

export default Videoplayer;
