import React, {useState} from 'react';
import {Image, ScrollView, View, ActivityIndicator} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Button from '../../Custom/CustomButton';
import TextInput from '../../Custom/CustomTextInput';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import {useSelector, useDispatch} from 'react-redux';
import createStyle from './styles';
import {setUser} from '../../Store/Reducer';
import {Formik} from 'formik';
import Snackbar from 'react-native-snackbar';
import * as yup from 'yup';
import {usePostMutation} from '../../Services';

const changePasswordValidationSchema = yup.object().shape({
  currentPassword: yup
    .string()
    .min(8, ({min}) => `Password must be at least ${min} character`)
    .required('Password is required'),
  newPassword: yup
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
    .oneOf([yup.ref('newPassword')], 'Passwords does not match'),
});

const ChangePassword = ({navigation, route}) => {
  const [isCurrentPasswordSecure, setIsCurrentPasswordSecure] = useState(true);
  const [isNewPasswordSecure, setIsNewPasswordSecure] = useState(true);
  const [isConfirmPasswordSecure, setIsConfirmPasswordSecure] = useState(true);
  const [changePass, responseInfo] = usePostMutation();
  const dispatch = useDispatch();
  const styles = useThemeAwareObject(createStyle);
  const reducerToken = useSelector(state => state.reducer.token);
  // console.log('Token', reducerToken);
  const user = useSelector(state => state.reducer.user);
  console.log('User', user);

  const handleData = async values => {
    console.log('Values', values);
    let url = 'reset_password';
    let method = 'POST';
    let token = reducerToken;
    let data = {
      password: values.currentPassword,
      new_password: values.newPassword,
    };
    try {
      let Temp = await changePass({url, method, body: data, token}).unwrap();
      if (Temp.status == 200) {
        dispatch(setUser(Temp?.data));
        navigation.pop();
      } else {
        Snackbar.show({
          text: Temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      Snackbar.show({
        text: 'NetWork Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  return (
    <Formik
      initialValues={{
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      }}
      validateOnMount={true}
      validationSchema={changePasswordValidationSchema}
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
                onChangeText={handleChange('currentPassword')}
                onBlur={handleBlur('currentPassword')}
                value={values.currentPassword}
                secureTextEntry={isCurrentPasswordSecure}
                placeholder={'Enter your current password'}
                icon={
                  <Icon
                    name={isCurrentPasswordSecure ? 'eye-off' : 'eye-outline'}
                    onPress={() => {
                      isCurrentPasswordSecure
                        ? setIsCurrentPasswordSecure(false)
                        : setIsCurrentPasswordSecure(true);
                    }}
                    style={styles.eyeIcon}
                  />
                }
              />
              {errors.currentPassword && touched.currentPassword && (
                <Text style={styles.errors}>{errors.currentPassword}</Text>
              )}
              <TextInput
                placeholderTextColor={styles.placeholderTextColor}
                style={styles.inputsContainer}
                onChangeText={handleChange('newPassword')}
                onBlur={handleBlur('newPassword')}
                value={values.newPassword}
                secureTextEntry={isNewPasswordSecure}
                placeholder={'Enter new password'}
                icon={
                  <Icon
                    name={isNewPasswordSecure ? 'eye-off' : 'eye-outline'}
                    onPress={() => {
                      isNewPasswordSecure
                        ? setIsNewPasswordSecure(false)
                        : setIsNewPasswordSecure(true);
                    }}
                    style={styles.eyeIcon}
                  />
                }
              />
              {errors.password && touched.newPassword && (
                <Text style={styles.errors}>{errors.newPassword}</Text>
              )}
              <TextInput
                placeholderTextColor={styles.placeholderTextColor}
                style={styles.inputsContainer}
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                value={values.confirmPassword}
                secureTextEntry={isConfirmPasswordSecure}
                placeholder={'Enter confirm password'}
                icon={
                  <Icon
                    name={isConfirmPasswordSecure ? 'eye-off' : 'eye-outline'}
                    onPress={() => {
                      isConfirmPasswordSecure
                        ? setIsConfirmPasswordSecure(false)
                        : setIsConfirmPasswordSecure(true);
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
              //   loading={responseInfo?.isLoading}
              text={'Confirm'}
              style={styles.signInbutton}
            />
          </View>
        </ScrollView>
      )}
    </Formik>
  );
};

export default ChangePassword;
