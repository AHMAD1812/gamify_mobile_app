import React, {useState} from 'react';
import {styles} from '../MyCourseVideo/styles';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../../Constants/Color';
import ICONS from 'react-native-vector-icons/FontAwesome5';
import Video from 'react-native-video';
const BuyCourse = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <ScrollView style={styles.card_ScrollView}>
        <Card style={styles.Main_Card}>
          <Video
            source={{
              uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            }}
            style={styles.videoP}
            controls={true}
            resizeMode="cover"
            hideShutterView={true}
            paused={true}
          />
        </Card>
        <View style={styles.bottom_Container}>
          <View style={styles.info}>
            <Icon name="person-outline" style={styles.info_Person_Icon} />
            <Text style={styles.info_Person_Name}>By James Morris</Text>
          </View>
          <View style={styles.bottom_Context_Container}>
            <Text style={styles.firstHeading}>App Development</Text>
            <View style={styles.containerCourseTime}>
              <ICONS name="clock" size={20} style={styles.card_Clock} />
              <Text style={styles.courseTime}>2h 30m</Text>
            </View>
            <Text style={styles.secondHeading}>About this Course</Text>
            <Text style={styles.courseText}>
              All types of educational & professional course available online
            </Text>
            <View style={styles.container_LFC}>
              <TouchableOpacity style={styles.container_Icons}>
                <Icon name="folder" style={styles.icons} />
                <Text style={styles.container_Text}>Lesson</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('Video_File')}
                style={styles.container_Icons}>
                <Icon name="file-tray" style={styles.icon2} />
                <Text style={styles.container_Text2}>Files</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('Video_Chat')}
                style={styles.container_Icons}>
                <Icon name="paper-plane" style={styles.icon2} />

                <Text style={styles.container_Text2}>Chat</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={styles.bottom_Cards}>
          <Card style={styles.card}>
            <TouchableOpacity style={styles.card_Container}>
              <Text style={styles.index_Number}>01 </Text>
              <View style={styles.card_Text}>
                <Text style={styles.card_heading}>Introduction </Text>
                <View style={styles.containerCourseTime}>
                  <ICONS name="clock" style={styles.card_Clock} />
                  <Text style={styles.card_Course_Mins}>24 min</Text>
                </View>
              </View>
              <Icon name="play-circle" style={styles.card_PlayBtn} />
            </TouchableOpacity>
          </Card>
          <Card style={styles.card}>
            <TouchableOpacity style={styles.card_Container}>
              <Text style={styles.index_Number}>02 </Text>
              <View style={styles.card_Text}>
                <Text style={styles.card_heading}>Intro to canva </Text>
                <View style={styles.containerCourseTime}>
                  <ICONS name="clock" style={styles.card_Clock} />
                  <Text style={styles.card_Course_Mins}>24 min</Text>
                </View>
              </View>
              <Icon name="play-circle" style={styles.card_PlayBtn} />
            </TouchableOpacity>
          </Card>
          <Card style={styles.card}>
            <TouchableOpacity style={styles.card_Container}>
              <Text style={styles.index_Number}>03 </Text>
              <View style={styles.card_Text}>
                <Text style={styles.card_heading}>Design Process </Text>
                <View style={styles.containerCourseTime}>
                  <ICONS name="clock" style={styles.card_Clock} />
                  <Text style={styles.card_Course_Mins}>24 min</Text>
                </View>
              </View>
              <Icon name="play-circle" style={styles.card_PlayBtn} />
            </TouchableOpacity>
          </Card>
          <Card style={styles.card}>
            <TouchableOpacity style={styles.card_Container}>
              <Text style={styles.index_Number}>04</Text>
              <View style={styles.card_Text}>
                <Text style={styles.card_heading}>Color Concept </Text>
                <View style={styles.containerCourseTime}>
                  <ICONS name="clock" style={styles.card_Clock} />
                  <Text style={styles.card_Course_Mins}>24 min</Text>
                </View>
              </View>
              <Icon name="play-circle" style={styles.card_PlayBtn} />
            </TouchableOpacity>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
};

export default BuyCourse;
