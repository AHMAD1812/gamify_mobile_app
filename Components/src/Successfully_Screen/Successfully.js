import React, {useCallback, useState} from 'react';
import {styles} from '../Successfully_Screen/styles';
import {Text, View, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../../Constants/Colors';

const Successfully_Screen = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <Image
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJWs_D12OJsq9LmPN-t03kT4qCrczpZOlLvW-EaPfS9T452-Uj7fO1shDgxcM96Ly01mQ&usqp=CAU',
        }}
        style={styles.images}
      />
      <View>
        <Text style={styles.Heading}>Successfully Purchased!</Text>
        <Text style={styles.txt}>
          In higher education in various countries, such as
          Canada,Israel,Nigeria and the united States, a course is a unit of
          teaching.
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate('Tabs')}
        style={styles.bottom_Button2}>
        <Text style={styles.button_text2}>Go to Course</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Successfully_Screen;
