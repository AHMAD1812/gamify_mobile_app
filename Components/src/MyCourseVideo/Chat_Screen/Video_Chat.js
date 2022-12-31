import React, {useState} from 'react';
import {styles} from '../Chat_Screen/styles';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar, TextInput} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../../Constants/Color';
import ICONS from 'react-native-vector-icons/FontAwesome5';
import Video from 'react-native-video';
const Video_Chat = ({navigation}) => {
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
              <TouchableOpacity
                onPress={() => navigation.navigate('BuyCourse')}
                style={styles.container_Icons}>
                <Icon name="folder" style={styles.icon2} />
                <Text style={styles.container_Text2}>Lesson</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('Video_File')}
                style={styles.container_Icons}>
                <Icon name="file-tray" style={styles.icon2} />
                <Text style={styles.container_Text2}>Files</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.container_Icons}>
                <Icon name="paper-plane" style={styles.icons} />

                <Text style={styles.container_Text}>Chat</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={styles.bottom_View}>
          <Image
            style={styles.images}
            source={require('../../../../assets/face1.jpg')}
          />
          <View style={styles.Comment_View}>
            <Text style={styles.bottom_Heading}>Surinder Thakur</Text>
            <Text style={styles.bottom_Text}>
              Does sigma wide angle lense work on canon M50 mark11?
            </Text>
          </View>
        </View>
        <View style={styles.border_Line}></View>
        <View style={styles.reaction}>
          <Icon name="heart" style={styles.heart_Icon} />
          <Text style={styles.like_txt}>372 Likes</Text>
          <ICONS name="comment-dots" style={styles.comment_Icon} />
          <Text style={styles.like_txt}>21 Comments</Text>
          <Text style={styles.like_txt}>14 Days Ago</Text>
        </View>
        <View style={styles.border_Line}></View>
        <View style={{width: '70%', marginLeft: 60}}>
          <View style={styles.bottom_View}>
            <Image
              style={styles.images}
              source={require('../../../../assets/face1.jpg')}
            />
            <View style={styles.Comment_View}>
              <Text style={styles.bottom_Heading}>Alexa James</Text>
              <Text style={styles.bottom_Text}>Im loving it.</Text>
            </View>
          </View>
          <View style={styles.border_Line}></View>
          <View style={styles.replies}>
            <Icon name="heart" style={styles.heart_Icon} />
            <Text style={styles.reply_like_txt}>15 Likes</Text>
            <Icon name="arrow-undo-sharp" style={styles.reply_comment_icon} />
            <Text style={styles.like_txt}>21 Comments</Text>
            <Text style={styles.reply_comment_Time}>5 days</Text>
          </View>
        </View>
        <View style={{flexDirection: 'row'}}>
          <TextInput
            style={styles.enter_Comment}
            placeholder="Write Your Comment"
            placeholderTextColor={'black'}
            underlineColor="transparent"
            activeUnderlineColor="transparent"></TextInput>
          <Icon
            name="send"
            onPress={() => navigation.navigate('Feedback')}
            style={styles.sendIcon}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Video_Chat;
