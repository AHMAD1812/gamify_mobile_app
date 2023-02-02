import React, {useState} from 'react';
import {Image, ScrollView, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Button from '../../Custom/CustomButton';
import TextInput from '../../Custom/CustomTextInput';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
import {Formik} from 'formik';
import * as yup from 'yup';

const loginValidationSchema = yup.object().shape({
  oldpassword: yup
    .string()
    .min(8, ({min}) => `Password must be at least ${min} character`)
    .required('Old Password is required')
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
      'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character',
    ),
  password: yup
    .string()
    .min(8, ({min}) => `Password must be at least ${min} character`)
    .required('Password is required')
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
      'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character',
    ),
  newpassword: yup
    .string()
    .min(8, ({min}) => `Password must be at least ${min} character`)
    .required('Password is required')
    .oneOf([yup.ref('password')], 'Passwords does not match'),
});

const SetNewPassword = ({navigation, route}) => {
  const [isPasswordSecure, setIsPasswordSecure] = useState(true);
  const [isPasswordSecure2, setIsPasswordSecure2] = useState(true);
  const [isPasswordSecure3, setIsPasswordSecure3] = useState(true);
  const styles = useThemeAwareObject(createStyle);
  // console.log('Email::::', route.params.email);
  return (
    <Formik
      initialValues={{oldpassword: '', password: '', newpassword: ''}}
      validateOnMount={true}
      validationSchema={loginValidationSchema}
      onSubmit={values => navigation.navigate('Categories')}>
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        touched,
        errors,
        isValid,
      }) => (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          style={styles.mainContainer}>
          <View style={styles.bottomContainer}>
            <Image
              style={styles.image}
              source={require('../../../assets/images/newPassword.png')}
            />
            <View style={styles.textInputContainer}>
              <TextInput
                placeholderTextColor={styles.placeholderTextColor}
                style={styles.inputsContainer}
                onChangeText={handleChange('oldpassword')}
                onBlur={handleBlur('oldpassword')}
                value={values.oldpassword}
                secureTextEntry={isPasswordSecure}
                placeholder={'Enter your password'}
                icon={
                  <Icon
                    name={isPasswordSecure ? 'eye-off' : 'eye-outline'}
                    onPress={() => {
                      isPasswordSecure
                        ? setIsPasswordSecure(false)
                        : setIsPasswordSecure(true);
                    }}
                    style={styles.eyeIcon}
                  />
                }
              />
              {errors.oldpassword && touched.oldpassword && (
                <Text style={styles.errors}>{errors.oldpassword}</Text>
              )}
              <TextInput
                placeholderTextColor={styles.placeholderTextColor}
                style={styles.inputsContainer}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.newpassword}
                secureTextEntry={isPasswordSecure2}
                placeholder={'Enter new password'}
                icon={
                  <Icon
                    name={isPasswordSecure2 ? 'eye-off' : 'eye-outline'}
                    onPress={() => {
                      isPasswordSecure2
                        ? setIsPasswordSecure2(false)
                        : setIsPasswordSecure2(true);
                    }}
                    style={styles.eyeIcon}
                  />
                }
              />
              {errors.password && touched.password && (
                <Text style={styles.errors}>{errors.password}</Text>
              )}
              <TextInput
                placeholderTextColor={styles.placeholderTextColor}
                style={styles.inputsContainer}
                onChangeText={handleChange('newpassword')}
                onBlur={handleBlur('newpassword')}
                value={values.newpassword}
                secureTextEntry={isPasswordSecure3}
                placeholder={'Enter confirm password'}
                icon={
                  <Icon
                    name={isPasswordSecure3 ? 'eye-off' : 'eye-outline'}
                    onPress={() => {
                      isPasswordSecure3
                        ? setIsPasswordSecure3(false)
                        : setIsPasswordSecure3(true);
                    }}
                    style={styles.eyeIcon}
                  />
                }
              />
              {errors.newpassword && touched.newpassword && (
                <Text style={styles.errors}>{errors.newpassword}</Text>
              )}
            </View>

            <Button
              onPress={() => handleSubmit()}
              textStyle={styles.btnText}
              text={'Confirm'}
              style={styles.signInbutton}
            />
          </View>
        </ScrollView>
      )}
    </Formik>
  );
};

export default SetNewPassword;
