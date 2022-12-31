import React, {Component, useState, useEffect} from 'react';
import {Image, View, ActivityIndicator} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {styles} from '../Splash_Screen/styles';
export default Splash = ({navigation}) => {
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setAnimate(false);
      navigation.navigate('FirstPage');
    }, 5000);
  }, []);
  return (
    <View style={styles.MainContainer}>
      <View style={styles.imageContainer}>
        <Image
          source={require('../../../assets/ProjectLogo/logo.png')}
          style={styles.image}
        />
      </View>
      <View style={styles.loader}>
        <ActivityIndicator
          animating={animate}
          color={COLORS.Dark_Blue}
          size="large"
        />
      </View>
    </View>
  );
};
