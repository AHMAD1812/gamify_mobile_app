import React, {useState, useRef, useEffect} from 'react';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Modal from 'react-native-modal';
import moment from 'moment/moment';
import Text from '../../Custom/CustomText';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Video from 'react-native-video';
import MediaControls, {PLAYER_STATES} from 'react-native-media-controls';
import {FlatList} from 'react-native-gesture-handler';
import {useThemeAwareObject} from '../../Theme';
import Orientation from 'react-native-orientation-locker';
import {usePostMutation} from '../../Services';
import {useSelector} from 'react-redux';
import createStyle from './styles';
import {baseUrl} from '../../Constants';
import {ActivityIndicator} from 'react-native';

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
  // const Options = [
  //   {
  //     opt: 'Mouse is very very important for us because without mouse we can not do anything anywhere so please use mouse.',
  //   },
  //   {opt: 'Computer'},
  //   {opt: 'Keyboard'},
  //   {opt: 'Monitor'},
  //   {opt: 'All of Them'},
  // ];
  useEffect(() => {
    handleCourse();
    return () => Orientation.lockToPortrait();
  }, []);
  const [favourites, favouriteResponse] = usePostMutation();
  const [removefavourites, remFavouriteResponse] = usePostMutation();
  const [addedCourseFlag, setAdded] = useState();
  const [mcqIndex, setMcqIndex] = useState(0);
  const [landScape, setLandScape] = useState(false);
  const [LFC, setLFC] = useState(false);
  const [isModal, setisModal] = useState(false);
  const [quizModal, setQuizModal] = useState(false);
  const [btnColor, setbtnColor] = useState(false);
  const handleModal = () => setisModal(!isModal);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [fullScreen, setFullScreen] = useState(false);
  const [playerState, setPlayerState] = useState(PLAYER_STATES.PAUSED);
  const [showModal, setShowModal] = useState(true);
  const [data, setData] = useState();
  const [Course, CourseResponse] = usePostMutation();
  const [quiztime, setQuizTime] = useState([]);
  const [option, setOption] = useState([]);
  const onSeeking = currentVideoTime => setCurrentTime(currentVideoTime);
  const videoPlayer = useRef(null);
  const onReplay = () => {
    videoPlayer?.current.seek(0);
    setCurrentTime(0);
    if (Platform.OS === 'android') {
      setPlayerState(PLAYER_STATES.PAUSED);
    } else {
      setPlayerState(PLAYER_STATES.PLAYING);
    }
  };

  const onProgress = data => {
    // console.log('QUIZTIME', quiztime);
    // console.log('MCQtime', mcqTime);
    let time = moment.utc(currentTime * 1000).format('HH:mm:ss');
    // console.log('Mooment', time);

    if (quiztime.includes(time) && showModal) {
      // setOption(
      //   data?.questions[mcqIndex] && data?.questions[mcqIndex]?.options,
      // );
      console.log('mcq::::', data?.questions[mcqIndex]);
      setShowModal(showModal);
      setQuizModal(true);
      setShowModal(false);
      setPlayerState(PLAYER_STATES.PAUSED);
    }
    if (quiztime.includes(parseInt(currentTime) - 1)) {
      setShowModal(true);
      setMcqIndex(mcqIndex + 1);
    }
    if (!isLoading) {
      setCurrentTime(data.currentTime);
    }
  };
  const onPaused = newState => {
    Orientation.lockToLandscape();
    setLandScape(true);
    setPlayerState(newState);
  };
  const onEnd = () => {
    setPlayerState(PLAYER_STATES.ENDED);
    setCurrentTime(duration);
  };
  const onSeek = seek => {
    videoPlayer?.current.seek(seek);
  };
  const onLoad = data => {
    setDuration(Math.round(data.duration));
    setIsLoading(false);
  };
  const handleOrientation = orientation => {
    orientation === 'LANDSCAPE-LEFT' || orientation === 'LANDSCAPE-RIGHT'
      ? setFullScreen(true)
      : //  StatusBar.setHidden(true)
        setFullScreen(false);
  };
  useEffect(() => {
    Orientation.addOrientationListener(handleOrientation);
    return () => {
      Orientation.removeOrientationListener(handleOrientation);
    };
  }, []);
  useEffect(() => {}, [Orientation]);
  const handleFullscreen = () => {
    setLandScape(!landScape);
    if (fullScreen) {
      setPlayerState(PLAYER_STATES.PAUSED);
      Orientation.lockToPortrait();
    } else {
      setPlayerState(PLAYER_STATES.PLAYING);
      Orientation.lockToLandscapeLeft();
    }
  };
  const onLoadStart = () => setIsLoading(true);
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
      } else {
        console.log('ELSE ERROR:::');
      }
    } catch (e) {
      console.log(e);
    }
  };
  const FavoriteList = async () => {
    let url = 'add_favourite_course';
    let method = 'POST';
    let token = Token;
    let Data = {course_id: data?.courses?.id};
    try {
      let Temp = await favourites({url, method, body: Data, token}).unwrap();
      console.log('Outside Temp  ', Temp);
      if (Temp.status == 200) {
        console.log('Api Hit  ', Temp);
        handleModal();
        setAdded(true);
      } else {
        console.log('ELSE ERROR');
      }
    } catch (e) {
      console.log(e);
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
        console.log('API HIT', Temp);
        handleModal();
        setAdded(false);
      } else {
        console.log('Else Error');
      }
    } catch (e) {
      console.log(e);
    }
  };
  // console.log('McqTitle', data?.questions[mcqIndex]?.title);
  // console.log('McqIndex', mcqIndex);

  return (
    <View style={styles.mainContainer}>
      <View>
        <Video
          source={{
            uri: baseUrl.base + data?.courses?.video,
          }}
          style={landScape ? styles.landScape : styles.videoPlayer}
          resizeMode="stretch"
          repeat={true}
          ref={ref => (videoPlayer.current = ref)}
          paused={Boolean(playerState)}
          onLoad={onLoad}
          onEnd={onEnd}
          onLoadStart={onLoadStart}
          onProgress={onProgress}
        />

        <MediaControls
          isFullScreen={isFullScreen}
          duration={duration}
          isLoading={isLoading}
          mainColor={styles.playBtnColor}
          onFullScreen={handleFullscreen}
          onPaused={onPaused}
          onReplay={onReplay}
          onSeek={onSeek}
          onSeeking={onSeeking}
          playerState={playerState}
          progress={currentTime}
        />
      </View>
      {fullScreen && (
        <TouchableOpacity
          onPress={() => {
            Orientation.lockToPortrait();
            setLandScape(false);
          }}
          style={styles.backIconView}>
          <Ionicons name="ios-chevron-back" style={styles.backicon} />
        </TouchableOpacity>
      )}
      {fullScreen && (
        <Modal style={styles.quizModal} isVisible={quizModal}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.question}>
              Question:{' '}
              <Text style={styles.questionStatement}>
                {data?.questions[mcqIndex]?.title}
              </Text>
            </Text>
            <FlatList
              data={option}
              ListEmptyComponent={<Text>Empty </Text>}
              renderItem={({item}) => {
                console.log('Items::::::::', item);
                return (
                  <TouchableOpacity
                    onPress={() => {
                      setQuizModal(false), setMcqIndex(mcqIndex + 1);
                      setPlayerState(PLAYER_STATES.PLAYING);
                    }}
                    style={styles.options}>
                    <View style={styles.textView}>
                      <Text style={styles.optionText}>{item.opt}</Text>
                    </View>
                    <View style={styles.checkView}>
                      <Ionicons name="md-checkmark" style={styles.checkIcon} />
                    </View>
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
            <FontAwesome5 name="clock" size={20} style={styles.courseClock} />
            <Text style={styles.courseTime}>{data?.courses?.playing_time}</Text>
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
            <TouchableOpacity
              disabled={LFC}
              onPress={() => setLFC(!LFC)}
              style={styles.iconView}>
              <Ionicons name="file-tray" style={styles.icons} />
              <Text style={styles.iconText}>Files</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Chat', {
                  username: data?.courses?.creator?.full_name,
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
            data={Data}
            renderItem={({item}) => {
              return (
                <TouchableOpacity style={styles.pdfView}>
                  <View style={styles.pdfImageView}>
                    <Image
                      resizeMode={'contain'}
                      source={{
                        uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/PDF_file_icon.svg/640px-PDF_file_icon.svg.png',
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
                {backgroundColor: 'red', borderColor: 'red'},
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
          <TouchableOpacity style={styles.watchNowButton}>
            <Text style={styles.watchNowText}>Complete</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal onBackButtonPress={handleModal} isVisible={isModal}>
        <View style={styles.modal}>
          <View style={styles.insideModalView}>
            <Image
              style={styles.modalImage}
              source={require('../../../assets/images/Success.png')}
            />
            <Text style={[styles.modalTextheading, {color: 'green'}]}>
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

          <TouchableOpacity style={styles.modalButton} onPress={handleModal}>
            <Text style={styles.buttonTxt}>Ok</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default Videoplayer;
