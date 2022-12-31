import React from 'react';
import {View, Image, TouchableOpacity} from 'react-native';
import {styles} from '../Welcome_Screen/styles';
import Text from '../../Custom/CustomText';
const Welcome = ({navigation}) => {
  return (
    <View style={styles.mainbackground}>
      <View style={styles.bottomContainer}>
        <Image
          style={styles.image}
          source={require('../../../assets/ProjectLogo/logo.png')}
        />
      </View>
      <View style={styles.buttonView}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Sign in your Account')}>
          <View style={styles.button}>
            <Text style={styles.textInput}>Get Started</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Welcome;
