import React, {useState} from 'react';
import {styles} from '../Course_Tracking/styles';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';

const Tracking_Course = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottom_Container}>
        <Text style={styles.firstHeading}>UI UX Design</Text>
        <TouchableOpacity>
          <Image
            source={require('../../../assets/webDesign.jpg')}
            style={styles.image}
          />
        </TouchableOpacity>
        <Text style={styles.secondHeading}>Course Completion Rate</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Certification')}>
          <Image
            source={{
              uri: 'https://images.nagwa.com/figures/explainers/245194820905/4.png',
            }}
            style={styles.graph}
          />
        </TouchableOpacity>
        <Card style={styles.bottom_Card}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View style={{flexDirection: 'column'}}>
              <Text style={styles.course}>Course </Text>
              <Text style={styles.course_limit}>65 </Text>
            </View>
            <Text style={styles.Line}>|</Text>
            <View style={{flexDirection: 'column'}}>
              <Text style={styles.completion}>Completion </Text>
              <Text style={styles.completion_limit}>30 </Text>
            </View>
          </View>
        </Card>
      </View>
    </View>
  );
};

export default Tracking_Course;
