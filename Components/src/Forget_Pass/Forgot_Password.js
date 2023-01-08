import React, {useState} from 'react';
import {COLORS} from '../../Constants/Colors';
import {
  View,
  Image,
  TextInput,
  Button,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Text from '../../Custom/CustomText';
import {styles} from './styles';

const Forgot_Password = ({navigation}) => {
  const [agree, setAgree] = useState(false);
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.mainContainer}>
        <View style={styles.bottomContainer}>
          <Image
            style={styles.image}
            source={require('../../../assets/images/forgotpasssword.png')}
          />
          <View style={styles.inputs_Container}>
            <TextInput
              style={styles.email}
              maxLength={30}
              allowFontScaling={false}
              placeholder="Enter Email Here"
              placeholderTextColor={COLORS.black}
            />
          </View>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Varification_Screen')}>
            <Text style={styles.textInput}> Send Code</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default Forgot_Password;
