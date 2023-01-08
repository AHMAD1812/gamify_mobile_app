import React, {useState} from 'react';
import {styles} from '../Video_Player/styles';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Modal from 'react-native-modal';
import Text from '../../Custom/CustomText';
import ICONS from 'react-native-vector-icons/FontAwesome5';
import Feather from 'react-native-vector-icons/Feather';

import Video from 'react-native-video';
import {COLORS} from '../../Constants/Colors';
import {FlatList} from 'react-native-gesture-handler';
const Videoplayer = ({navigation}) => {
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
      <View style={styles.Main_Card}>
        <Video
          source={{
            uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
          }}
          style={styles.videoP}
          controls={true}
          resizeMode="cover"
          hideShutterView={true}
          paused={false}
          repeat={true}
        />
      </View>
      <View style={styles.bottom_Container}>
        <View style={styles.bottom_Context_Container}>
          <View style={styles.info}>
            <Icon name="person-outline" style={styles.info_Person_Icon} />
            <Text style={styles.info_Person_Name}>By James Morris</Text>
          </View>

          <Text style={styles.firstHeading}>App Development</Text>
          <View style={styles.containerCourseTime}>
            <ICONS name="clock" size={20} style={styles.cardClock} />
            <Text style={styles.courseTime}>2h 30m</Text>
          </View>

          <View style={styles.containerLFC}>
            <View>
              <TouchableOpacity
                disabled={!LFC}
                onPress={() => setLFC(!LFC)}
                style={styles.container_Icons}>
                <Icon name="folder" style={styles.icons} />
                <Text style={styles.container_Text}>Intro</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              disabled={LFC}
              onPress={() => setLFC(!LFC)}
              style={styles.container_Icons}>
              <Icon name="file-tray" style={styles.icons} />
              <Text style={styles.container_Text}>Files</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('VideoChat')}
              style={styles.container_Icons}>
              <Icon name="paper-plane" style={styles.icons} />

              <Text style={styles.container_Text}>Chat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.card_ScrollView}>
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
            style={styles.FlatList}
            data={Data}
            renderItem={({item}) => {
              return (
                <View style={styles.card}>
                  <TouchableOpacity style={styles.card_Container}>
                    <View style={styles.card_Image}>
                      <Image
                        source={{
                          uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/PDF_file_icon.svg/640px-PDF_file_icon.svg.png',
                        }}
                        style={styles.index_Number}
                      />
                    </View>
                    <View style={styles.card_Text}>
                      <Text style={styles.card_heading}>{item.heading} </Text>
                      <View style={styles.containerCourseTime}>
                        <Text style={styles.card_Course_Mins}>{item.name}</Text>
                      </View>
                    </View>
                    <Feather
                      name="more-horizontal"
                      style={styles.card_PlayBtn}
                    />
                  </TouchableOpacity>
                </View>
              );
            }}
          />
        )}
      </ScrollView>
      <View style={styles.bottomButton}>
        <TouchableOpacity
          style={[
            {
              backgroundColor: btnColor ? COLORS.Dark_Blue : COLORS.Dark_White,
            },
            styles.bottomButton1,
          ]}
          onPress={() => {
            setbtnColor(!btnColor);
            navigation.navigate('popularity');
          }}>
          <Text
            style={[
              {
                color: btnColor ? COLORS.Dark_White : COLORS.Dark_Blue,
              },
              styles.buttontext1,
            ]}>
            Favorite
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            {
              backgroundColor: !btnColor ? COLORS.Dark_Blue : COLORS.Dark_White,
            },
            styles.bottomButton2,
          ]}
          onPress={() => {
            setbtnColor(!btnColor), handleModal();
          }}>
          <Text
            style={[
              {
                color: !btnColor ? COLORS.Dark_White : COLORS.Dark_Blue,
              },
              styles.buttontext2,
            ]}>
            Watch Now
          </Text>
        </TouchableOpacity>
      </View>
      <Modal onBackButtonPress={handleModal} isVisible={isModal}>
        <View style={styles.modal}>
          <View style={styles.text}>
            <Image
              style={styles.modalImage}
              source={{
                uri: 'https://freepngimg.com/save/107722-verified-badge-facebook-free-download-png-hd/940x930',
              }}
            />
            <Text style={styles.modalTextheading}>Sucess!</Text>
            <Text style={styles.modalText}>Course Add to your List</Text>
          </View>

          <TouchableOpacity style={styles.block} onPress={handleModal}>
            <Text style={styles.buttonTxt}>Ok</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default Videoplayer;
