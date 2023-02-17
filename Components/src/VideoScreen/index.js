import React, {useState, useRef, useEffect} from 'react';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Modal from 'react-native-modal';
import Text from '../../Custom/CustomText';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Video from 'react-native-video';
import MediaControls, {PLAYER_STATES} from 'react-native-media-controls';
import {COLORS} from '../../Constants/Colors';
import {FlatList} from 'react-native-gesture-handler';
import {useThemeAwareObject} from '../../Theme';
import Orientation from 'react-native-orientation-locker';
import createStyle from './styles';
const Videoplayer = ({navigation, route}) => {
  const styles = useThemeAwareObject(createStyle);
  const Data = [
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
  ];
  const Options = [
    {
      opt: 'Mouse is very very important for us because without mouse we can not do anything anywhere so please use mouse.',
    },
    {opt: 'Computer'},
    {opt: 'Keyboard'},
    {opt: 'Monitor'},
    {opt: 'All of Them'},
  ];
  useEffect(() => {
    return () => Orientation.lockToPortrait();
  }, []);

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

  const time = [3, 15, 25];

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
    if (time.includes(parseInt(data.currentTime)) && showModal) {
      setQuizModal(true);
      setShowModal(false);
      setPlayerState(PLAYER_STATES.PAUSED);
    }
    if (time.includes(parseInt(data.currentTime) - 1)) {
      setShowModal(true);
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
  const onLoadStart = () => setIsLoading(true);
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

  return (
    <View style={styles.mainContainer}>
      <View>
        <Video
          source={{
            uri: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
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
                An electronic machine which takes input and gives useful
                information is called ?
              </Text>
            </Text>
            <FlatList
              data={Options}
              renderItem={({item}) => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      setQuizModal(false),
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
              By James Morris
            </Text>
          </View>
          <Text numberOfLines={1} style={styles.courseTitle}>
            {route.params.courseName}
          </Text>
          <View style={styles.containerCourseTimeView}>
            <FontAwesome5 name="clock" size={20} style={styles.courseClock} />
            <Text style={styles.courseTime}>{route.params.courseTime}</Text>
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
                navigation.navigate('Chat', {username: 'James Morris'})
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
            Android is a mobile operating system based on a modified version of
            the Linux kernel and other open-source software, designed primarily
            for touchscreen mobile devices such as smartphones and tablets.
            Android is a mobile operating system based on a modified version of
            the Linux kernel and other open-source software, designed primarily
            for touchscreen mobile devices such as smartphones and tablets.
            Android is a mobile operating system based on a modified version of
            the Linux kernel and other open-source software, designed primarily
            for touchscreen mobile devices such as smartphones and tablets.
            Android is a mobile operating system based on a modified version of
            the Linux kernel and other open-source software, designed primarily
            for touchscreen mobile devices such as smartphones and tablets.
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
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            {
              backgroundColor: btnColor ? COLORS.Dark_Blue : COLORS.Dark_White,
            },
            styles.favoriteButton,
          ]}
          onPress={() => {
            setbtnColor(!btnColor);
            navigation.navigate('popularity');
          }}>
          <Text style={styles.favoriteText}>Favorite</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.watchNowButton}
          onPress={() => {
            handleModal();
          }}>
          <Text style={styles.watchNowText}>Watch Now</Text>
        </TouchableOpacity>
      </View>
      <Modal onBackButtonPress={handleModal} isVisible={isModal}>
        <View style={styles.modal}>
          <View style={styles.insideModalView}>
            <Image
              style={styles.modalImage}
              source={{
                uri: 'https://freepngimg.com/save/107722-verified-badge-facebook-free-download-png-hd/940x930',
              }}
            />
            <Text style={styles.modalTextheading}>Success!</Text>
            <Text style={styles.modalText}>Wait your playList is Loading!</Text>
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
