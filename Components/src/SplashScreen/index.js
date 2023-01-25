import React, {useState, useEffect} from 'react';
import {Image, View, ActivityIndicator} from 'react-native';
import Button from '../../Custom/CustomButton';
import createStyle from './styles';
import {useThemeAwareObject} from '../../Theme';
export default Splash = ({navigation}) => {
  const [animate, setAnimate] = useState(true);
  const styles = useThemeAwareObject(createStyle);
  useEffect(() => {
    setTimeout(() => {
      setAnimate(false);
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
          color={styles.loader.color}
          size="large"
        />
      </View>
      {!animate && (
        <Button
          onPress={() => navigation.navigate('SignIn')}
          text={'Get Started'}
          textStyle={styles.btnText}
          style={styles.footerButton}
        />
      )}
    </View>
  );
};
