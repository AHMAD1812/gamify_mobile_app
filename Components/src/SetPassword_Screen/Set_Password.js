import React, {useState} from 'react';
import {
  View,
  Image,
  Button,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Text from '../../Custom/CustomText';
import {styles} from '../SetPassword_Screen/styles';
import Icon from 'react-native-vector-icons/Ionicons';

const SetNewPassword = ({navigation}) => {
  const [isPasswordSecure, setIsPasswordSecure] = useState(true);
  const [isPasswordSecure2, setIsPasswordSecure2] = useState(true);
  const [isPasswordSecure3, setIsPasswordSecure3] = useState(true);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottomContainer}>
        <Image
          style={styles.image}
          source={{
            uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
          }}
        />
        <View style={styles.inputs_Container}>
          <TextInput
            allowFontScaling={false}
            secureTextEntry={isPasswordSecure}
            style={styles.textInputs}
            placeholder="Enter Old Password"
          />
          <Icon
            name={isPasswordSecure ? 'eye-off' : 'eye-outline'}
            onPress={() => {
              isPasswordSecure
                ? setIsPasswordSecure(false)
                : setIsPasswordSecure(true);
            }}
            style={styles.eyeIcon}
          />
        </View>
        <View style={styles.inputs_Container}>
          <TextInput
            secureTextEntry={isPasswordSecure2}
            style={styles.textInputs}
            allowFontScaling={false}
            placeholder="Enter New Password"
          />
          <Icon
            name={isPasswordSecure2 ? 'eye-off' : 'eye-outline'}
            onPress={() => {
              isPasswordSecure2
                ? setIsPasswordSecure2(false)
                : setIsPasswordSecure2(true);
            }}
            style={styles.eyeIcon}
          />
        </View>
        <View style={styles.inputs_Container}>
          <TextInput
            allowFontScaling={false}
            secureTextEntry={isPasswordSecure3}
            style={styles.textInputs}
            placeholder="Confirm Password"
          />
          <Icon
            name={isPasswordSecure3 ? 'eye-off' : 'eye-outline'}
            onPress={() => {
              isPasswordSecure3
                ? setIsPasswordSecure3(false)
                : setIsPasswordSecure3(true);
            }}
            style={styles.eyeIcon}
          />
        </View>
      </View>
      <View style={styles.bottomView}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Categories')}
          style={styles.signin_Button}>
          <Text style={styles.btnText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SetNewPassword;
