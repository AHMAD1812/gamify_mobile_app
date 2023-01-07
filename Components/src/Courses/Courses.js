import React, {useState} from 'react';
import {styles} from '../Courses/styles';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import ICONS from 'react-native-vector-icons/FontAwesome5';
import {COLORS} from '../../Constants/Colors';
import Text from '../../Custom/CustomText';
const Courses = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottom_Container}>
        <TouchableOpacity onPress={() => navigation.navigate('videoplayer')}>
          <Image
            source={require('../../../assets/UIUXDesign.jpg')}
            style={styles.image}
          />
        </TouchableOpacity>
        <Text style={styles.firstHeading}>App Development</Text>
        <View style={styles.containerCourseTime}>
          <ICONS name="clock" size={20} color={COLORS.Orangecolor} />
          <Text style={styles.courseTime}>2h 30m</Text>
        </View>
        <View style={styles.container_LFC}>
          <TouchableOpacity style={styles.container_Icons}>
            <Icon name="folder" style={styles.icons} />
            <Text style={styles.container_Text}>Description</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.container_Icons}>
            <Icon name="file-tray" style={styles.icons} />
            <Text style={styles.container_Text}>Files</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.container_Icons}>
            <Icon name="ios-chatbubble" style={styles.icons} />

            <Text style={styles.container_Text}>chat</Text>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.card_ScrollView}>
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
      </ScrollView>
      <View style={styles.bottom_Button}>
        <TouchableOpacity style={styles.bottom_Button1}>
          <Text style={styles.button_text1}>Add Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('checkout')}
          style={styles.bottom_Button2}>
          <Text style={styles.button_text2}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Courses;
