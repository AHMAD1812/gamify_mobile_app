import React, {useState} from 'react';
import {
  View,
  Image,
  TextInput,
  Button,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {styles} from './styles';
import Text from '../../Custom/CustomText';

const Varification = ({navigation}) => {
  return (
    <ScrollView>
      <View style={styles.mainContainer}>
        <View style={styles.bottomContainer}>
          <Image
            style={styles.image}
            source={{
              uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
            }}
          />
          <View>
            <Text style={styles.heading}>Varification</Text>
            <Text style={styles.para}>You will get OTP via Email</Text>
          </View>
          <View style={styles.inputs_Container}>
            <TextInput
              allowFontScaling={false}
              style={styles.otp}
              maxLength={4}
            />
          </View>
          <Text style={styles.para2}>
            Did't Recieve the verification OTP?{'  '}
            <Text>
              <Text style={styles.resend_Txt}>Resend again</Text>
            </Text>
          </Text>

          <View style={styles.bottom_Button}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('Set_Password')}>
              <Text style={styles.textInput}> VERIFY</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default Varification;
