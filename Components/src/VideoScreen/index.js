import React, {useState} from 'react';
import {styles} from './styles';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Modal from 'react-native-modal';
import Text from '../../Custom/CustomText';
import ICONS from 'react-native-vector-icons/FontAwesome5';
import Feather from 'react-native-vector-icons/Feather';
// import VideoPlayer from 'react-native-video-controls';
// import Video from 'react-native-video';
import VideoPlayer from 'react-native-video-player';
import {COLORS} from '../../Constants/Colors';
import {FlatList} from 'react-native-gesture-handler';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const Videoplayer = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);
  const Data = [
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
    {heading: 'UI Fundamentals', name: 'Shared by Surinder T.'},
  ];
  const [LFC, setLFC] = useState(false);
  const [isModal, setisModal] = useState(false);
  const [btnColor, setbtnColor] = useState(false);
  const handleModal = () => setisModal(!isModal);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.videoPlayerView}>
        <VideoPlayer
          video={{
            uri: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
          }}
          style={styles.videoPlayer}
          controls={true}
          resizeMode="cover"
          hideShutterView={true}
          paused={false}
          repeat={true}
          thumbnail={{uri: 'https://i.picsum.photos/id/866/1600/900.jpg'}}
        />
      </View>
      <View style={styles.infoBackView}>
        <View style={styles.infoDataContainer}>
          <View style={styles.infoView}>
            <Icon name="person-outline" style={styles.personIcon} />
            <Text numberOfLines={1} style={styles.instructorName}>
              By James Morris
            </Text>
          </View>

          <Text numberOfLines={1} style={styles.courseTitle}>
            App Development
          </Text>
          <View style={styles.containerCourseTimeView}>
            <ICONS name="clock" size={20} style={styles.courseClock} />
            <Text style={styles.courseTime}>2h 30m</Text>
          </View>

          <View style={styles.containerLFC}>
            <View>
              <TouchableOpacity
                disabled={!LFC}
                onPress={() => setLFC(!LFC)}
                style={styles.iconView}>
                <Icon name="folder" style={styles.icons} />
                <Text style={styles.iconText}>Intro</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              disabled={LFC}
              onPress={() => setLFC(!LFC)}
              style={styles.iconView}>
              <Icon name="file-tray" style={styles.icons} />
              <Text style={styles.iconText}>Files</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('VideoChat')}
              style={styles.iconView}>
              <Icon name="paper-plane" style={styles.icons} />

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
                  <Feather name="more-horizontal" style={styles.more} />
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
