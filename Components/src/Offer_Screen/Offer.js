import React, {Component} from 'react';
import {View, Image, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Entypo';
import {styles} from '../Offer_Screen/styles';

const Offer = () => {
  return (
    <View style={styles.MainContainer}>
      <View style={styles.bottomContainer}>
        <Icon name="cross" style={styles.cancel_Icon} />
        <Image
          source={require('../../../assets/gamify.png')}
          style={styles.image}
        />
        <View style={styles.texts}>
          <Text style={styles.discount_Heading}>50%OFF</Text>
          <Text style={styles.discount_Heading2}>Online Courses</Text>
          <Text style={styles.discount_Text}>7-Day Free Trial Available.</Text>
          <Text style={styles.discount_Text}>
            Starts $10/Month. Cancel Anytime.
          </Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('offer')}>
          <View style={styles.signup_Button}>
            <Text style={styles.textInputs}> Start 7 days of free trial</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Offer;
