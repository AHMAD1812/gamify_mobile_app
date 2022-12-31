import React from 'react';
import {styles} from '../Certificate/styles';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import Tabs from '../../Navigation/Tabs';
const Certificate_Screen = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottom_Container}>
        <View>
          <Text style={styles.firstHeading}>How to get Certificate?</Text>
          <Text style={styles.courseText}>
            If you want a Certificate of your course you have to watch all the
            course videos and answer the question which are mention above in the
            video.
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('')}>
            <Image
              source={{
                uri: 'https://free4kwallpapers.com/uploads/originals/2020/10/30/colorful-wallpaper.png',
              }}
              style={styles.image}
            />
          </TouchableOpacity>
          <Text style={styles.courseText}>
            If your score is above then 70% you will get a notyification oon
            email and from there you can download the certificate
          </Text>
        </View>
      </View>
      <Tabs style={styles.bottom_Navigator} />
    </View>
  );
};

export default Certificate_Screen;
