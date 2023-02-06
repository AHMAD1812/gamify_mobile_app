import React, {useState} from 'react';
import {Image, ScrollView, View, ActivityIndicator} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Button from '../../Custom/CustomButton';
import TextInput from '../../Custom/CustomTextInput';
import Text from '../../Custom/CustomText';
import {usePostMutation} from '../../Services';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
import {Formik} from 'formik';
import * as yup from 'yup';

const loginValidationSchema = yup.object().shape({
  password: yup
    .string()
    .min(8, ({min}) => `Password must be at least ${min} character`)
    .required('Password is required')
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
      'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character',
    ),
  confirmPassword: yup
    .string()
    .min(8, ({min}) => `Password must be at least ${min} character`)
    .required('Password is required')
    .oneOf([yup.ref('password')], 'Passwords does not match'),
});

const SetNewPassword = ({navigation, route}) => {
  const [isPasswordSecure2, setIsPasswordSecure2] = useState(true);
  const [isPasswordSecure3, setIsPasswordSecure3] = useState(true);
  const styles = useThemeAwareObject(createStyle);
  const [confirmPassApi, responseInfo] = usePostMutation();
  // console.log('Email::::', route.params.email);

  const handleData = async data => {
    console.log('Password', data);
    let data1 = {
      email: route.params.email,
      password: data.password,
    };
    let url = 'change_password';
    let method = 'POST';
    try {
      let Temp = await confirmPassApi({url, method, body: data1}).unwrap();
      if (Temp.status == 200) {
        navigation.navigate('SignIn');
      } else {
        Snackbar.show({
          text: Temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch {
      Snackbar.show({
        text: 'Netwrok Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  return (
    <Formik
      initialValues={{password: '', confirmPassword: ''}}
      validateOnMount={true}
      validationSchema={loginValidationSchema}
      onSubmit={values => handleData(values)}>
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
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.confirmPassword}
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
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                value={values.confirmPassword}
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
              {errors.confirmPassword && touched.confirmPassword && (
                <Text style={styles.errors}>{errors.confirmPassword}</Text>
              )}
            </View>

            <Button
              onPress={() => handleSubmit()}
              textStyle={styles.btnText}
              loading={responseInfo?.isLoading}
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
