import React, {useState} from 'react';
import {styles} from '../SignUp_Screen/styles';
import Text from '../../Custom/CustomText';
import {View, TextInput, TouchableOpacity, ScrollView} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const SignUp = ({navigation}) => {
  const [agree, setAgree] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(true);

  return (
    <ScrollView>
      <View style={styles.mainContainer}>
        <View style={styles.text_Container}>
          <Text style={styles.first_Heading}>Create New Account</Text>
          <Text style={styles.first_Para}>
            Create new Account if you don't have
          </Text>
        </View>
        <View style={styles.top_Buttons}>
          <TouchableOpacity style={styles.top_First_Button}>
            <Text style={styles.text}>Student</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.top_First_Button}>
            <Text style={styles.text}>Tutor</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputs_Container}>
          <TextInput
            style={styles.inputText}
            maxLength={25}
            allowFontScaling={false}
            placeholder="Enter Name Here"
            placeholderTextColor={COLORS.black}
          />
        </View>
        <View style={styles.inputs_Container}>
          <TextInput
            style={styles.inputText}
            maxLength={25}
            allowFontScaling={false}
            placeholder="Enter Email Here"
            placeholderTextColor={COLORS.black}
          />
        </View>
        <View style={styles.inputs_Container}>
          <TextInput
            style={styles.inputText}
            maxLength={25}
            allowFontScaling={false}
            placeholder="Enter Password Here"
            placeholderTextColor={COLORS.black}
            secureTextEntry={passwordVisible}
          />
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
          <View style={styles.button}>
            <Text style={styles.textInput}> Sign Up</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.footer}>
          <Text style={styles.bottom_Text}>Already have an Account?</Text>

          <TouchableOpacity style={styles.signin_Button}>
            <Text style={styles.textInputs}> Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default SignUp;
