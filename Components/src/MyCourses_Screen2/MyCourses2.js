import React, {useState} from 'react';
import {styles} from '../MyCourses_Screen2/styles';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import ICONS from 'react-native-vector-icons/FontAwesome5';
import {COLORS} from '../../Constants/Colors';
const MyCourses2 = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottom_Container}>
        <TouchableOpacity>
          <Image
            source={require('../../../assets/UIUXDesign.jpg')}
            style={styles.image}
          />
        </TouchableOpacity>
        <Text style={styles.firstHeading}>UI UX Design</Text>
        <View style={styles.containerCourseTime}>
          <ICONS name="clock" size={20} color={COLORS.Orangecolor} />
          <Text style={styles.courseTime}>2h 30m</Text>
        </View>
        <Text style={styles.secondHeading}>About this Course</Text>
        <Text style={styles.courseText}>
          All types of educational & professional course available online
        </Text>
        <React.Fragment>
          <View style={styles.container_LFC}>
            <TouchableOpacity style={styles.container_Icons}>
              <Icon name="folder" style={styles.icons} />
              <Text style={styles.container_Text}>Lesson</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.container_Icons}>
              <Icon name="file-tray" style={styles.icons} />
              <Text style={styles.container_Text}>Files</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('Chat')}
              style={styles.container_Icons}>
              <Icon name="paper-plane" style={styles.icons} />

              <Text style={styles.container_Text}>Chat</Text>
            </TouchableOpacity>
          </View>
        </React.Fragment>
      </View>
      <ScrollView style={styles.card_ScrollView}>
        <Card style={styles.card}>
          <TouchableOpacity
            onPress={() => navigation.navigate('BuyCourse')}
            style={styles.card_Container}>
            <Text style={styles.index_Number}>01 </Text>
            <View style={styles.card_Text}>
              <Text style={styles.card_heading}>Chapter 1 </Text>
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
              <Text style={styles.card_heading}>Chapter 2 </Text>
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
              <Text style={styles.card_heading}>Chapter 3 </Text>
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
              <Text style={styles.card_heading}>Chapter 4 </Text>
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
            <Text style={styles.index_Number}>05</Text>
            <View style={styles.card_Text}>
              <Text style={styles.card_heading}>Chapter 5 </Text>
              <View style={styles.containerCourseTime}>
                <ICONS name="clock" style={styles.card_Clock} />
                <Text style={styles.card_Course_Mins}>24 min</Text>
              </View>
            </View>
            <Icon name="play-circle" style={styles.card_PlayBtn} />
          </TouchableOpacity>
        </Card>
      </ScrollView>
    </View>
  );
};

export default MyCourses2;
