import React, {useCallback, useState} from 'react';
import {styles} from '../Notification_Screen/styles';
import CheckBox from '@react-native-community/checkbox';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import Slider from '@react-native-community/slider';
import {COLORS} from '../../Constants/Colors';
const Notification_Screen = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottomContainer1}>
        <Text style={styles.Type_Heading}>Today</Text>
        <View style={styles.today_card}>
          <Card style={styles.card}>
            <View style={styles.inside_Card}>
              <View style={styles.first_Row}>
                <Text style={styles.name}>Admin</Text>
                <Text style={styles.Time}>2h 27min ago</Text>
              </View>
              <Text style={styles.Time}>
                Asked to join online Courses regarding professional web
                designing .
              </Text>
            </View>
          </Card>
          <Card style={styles.card}>
            <View style={styles.inside_Card}>
              <View style={styles.first_Row}>
                <Text style={styles.name}>Admin</Text>
                <Text style={styles.Time}>2h 27min ago</Text>
              </View>
              <Text style={styles.Time}>
                Asked to join online Courses regarding professional web
                designing .
              </Text>
            </View>
          </Card>
          <Card style={styles.card}>
            <View style={styles.inside_Card}>
              <View style={styles.first_Row}>
                <Text style={styles.name}>Admin</Text>
                <Text style={styles.Time}>2h 27min ago</Text>
              </View>
              <Text style={styles.Time}>
                Asked to join online Courses regarding professional web
                designing .
              </Text>
            </View>
          </Card>
        </View>

        <Text style={styles.Type_Heading}>Yesterday</Text>
        <Card style={styles.card}>
          <View style={styles.inside_Card}>
            <View style={styles.first_Row}>
              <Text style={styles.name}>Admin</Text>
              <Text style={styles.Time}>2h 27min ago</Text>
            </View>
            <Text style={styles.Time}>
              Asked to join online Courses regarding professional web designing
              .
            </Text>
          </View>
        </Card>
      </View>
    </View>
  );
};

export default Notification_Screen;
