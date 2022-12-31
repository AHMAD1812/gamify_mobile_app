import React, {useState, useEffect} from 'react';
import {styles} from '../SignIn_Screen/styles';
import {COLORS} from '../../Constants/Colors';

import {Keyboard, View, TextInput, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/';
import Text from '../../Custom/CustomText';
const SignIn = ({navigation}) => {
  const [passwordVisible, setPasswordVisible] = useState(true);

  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottomContainer}>
        <View style={styles.text_Container}>
          <Text style={styles.first_Heading}>Welcome Back</Text>
          <Text Text={false} style={styles.first_Para}>
            Create new Account if you don't have
          </Text>
        </View>
        <View style={styles.inputs_Container}>
          <TextInput
            Text={false}
            allowFontScaling={false}
            style={styles.btnText}
            maxLength={25}
            placeholder="Enter Email Here"
            placeholderTextColor={COLORS.black}
          />
        </View>
        <View style={styles.inputs_Container}>
          <TextInput
            allowFontScaling={false}
            style={styles.btnText}
            maxLength={25}
            placeholder="Enter Password Here"
            secureTextEntry={passwordVisible}
            placeholderTextColor={COLORS.black}
          />
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('Forgot Password')}
          style={styles.forget_Pass}>
          <Text Text={false} style={{color: COLORS.Dark_Blue}}>
            Forget password?
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
          <View style={styles.button}>
            <Text Text={false} style={styles.textInput}>
              Sign In
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      {!isKeyboardVisible && (
        <View style={styles.footer}>
          <Text style={styles.bottom_Text}>Dont't Have an Account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Sign_up')}>
            <View style={styles.signup_Button}>
              <Text Text={false} style={styles.textInputs}>
                Sign Up
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default SignIn;
