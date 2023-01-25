import React, {useState} from 'react';
import {styles} from '../Transaction_History/styles';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';

const Transaction_Screen = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottom_Container}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Tracking Course')}>
          <Image
            source={{
              uri: 'https://images.ctfassets.net/pdf29us7flmy/2wG8ah2H71AaboKXxJikkC/76e80c9d3833d1054bc327db256e69a0/GOLD-6487-CareerGuide-Batch04-Images-GraphCharts-02-Bar.png',
            }}
            style={styles.image}
          />
        </TouchableOpacity>

        <Card style={styles.card}>
          <TouchableOpacity
            onPress={() => navigation.navigate('')}
            style={styles.card_Container}>
            <Image
              source={require('../../../assets/faces/face1.jpg')}
              style={styles.bottom_Card_Image}
            />
            <Text style={styles.card_heading}>Android School </Text>
            <View style={styles.containerCourseTime}></View>
            <Text style={styles.index_Number}>$100.00 </Text>
          </TouchableOpacity>
        </Card>
        <Card style={styles.card}>
          <TouchableOpacity
            onPress={() => navigation.navigate('')}
            style={styles.card_Container}>
            <Image
              source={require('../../../assets/faces/face1.jpg')}
              style={styles.bottom_Card_Image}
            />
            <Text style={styles.card_heading}>Mobile responsive </Text>
            <View style={styles.containerCourseTime}></View>
            <Text style={styles.index_Number}>$70.00 </Text>
          </TouchableOpacity>
        </Card>
      </View>
    </View>
  );
};

export default Transaction_Screen;
