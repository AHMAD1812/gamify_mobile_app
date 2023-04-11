import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {Formik} from 'formik';
import React, {useState} from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import Snackbar from 'react-native-snackbar';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useDispatch} from 'react-redux';
import * as yup from 'yup';
import Button from '../../Custom/CustomButton';
import Text from '../../Custom/CustomText';
import TextInput from '../../Custom/CustomTextInput';
import {usePostMutation} from '../../Services';
import {setToken, setUser} from '../../Store/Reducer';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';

const loginValidationSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter valid email')
    .required('Email address is required'),
  password: yup
    .string()
    .min(8, ({min}) => `Password must be at least ${min} character`)
    .required('Password is required'),
});
const SignIn = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);
  const [PostApi, responseInfo] = usePostMutation();
  const [socialLogin, socialLoginResponse] = usePostMutation();
  const dispatch = useDispatch();
  const [isPasswordSecure, setIsPasswordSecure] = useState(true);
  const [user, getUser] = useState({});
  const handleData = async data => {
    let url = 'login';
    let method = 'POST';
    try {
      let res = await PostApi({url, method, body: data}).unwrap();
      if (res.status == 200) {
        dispatch(setUser(res.data.user));
        dispatch(setToken(res.data.access_token));
      } else {
        Snackbar.show({
          text: res?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  //Google Login

  const signIn = async () => {
    GoogleSignin.signOut();
    try {
      GoogleSignin.configure({
        scopes: ['profile', 'email'],
        androidClientId:
          '886548426384-ahq3cf6avo2vu86oh4pvc8l3tglugu83.apps.googleusercontent.com',
        webClientId:
          '886548426384-9n84as4a689gqksrkh7h1brsrhjtlatm.apps.googleusercontent.com',
        // offlineAccess: true,
        // forceCodeForRefreshToken: true,
      });
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      googleLogin(userInfo);

      // console.log('userInfo... ', userInfo.user.id);
    } catch (error) {
      // console.log('error', error);
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // console.log('err... ', error);
        // user cancelled the login flow
      } else if (error.code === statusCodes.IN_PROGRESS) {
        // console.log('err... ', error);
        // operation (e.g. sign in) is in progress already
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        // console.log('err... ', error);
        // play services not available or outdated
      } else {
        // console.log('err... ', error);
        // some other error happened
      }
    }
  };

  const googleLogin = async userInfo => {
    let url = 'social_login';
    let method = 'POST';
    let data = {google_id: userInfo.user.id, avatar: userInfo.user.photo};
    try {
      let Temp = await socialLogin({
        url,
        method,
        body: data,
      }).unwrap();
      if (Temp.status == 200) {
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
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };

  const signOut = async () => {
    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
      getUser({});
    } catch (error) {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  return (
    <Formik
      initialValues={{
        email: __DEV__ ? 'ali@gmail.com' : '',
        password: __DEV__ ? 'Ali1234#' : '',
      }}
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
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={styles.mainContainer}>
          <View style={styles.bottomContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.firstHeading}>Welcome Back</Text>
              <Text Text={false} style={styles.firstPara}>
                Create new Account if you don't have
              </Text>
            </View>
            <View style={styles.textInputContainer}>
              <TextInput
                placeholderTextColor={styles.placeholderTextColor}
                keyboardType="email-address"
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                value={values.email}
                style={styles.inputsContainer}
                placeholder={'Enter Email Here'}
              />
              {errors.email && touched.email && (
                <Text style={styles.errors}>{errors.email}</Text>
              )}
              <TextInput
                placeholderTextColor={styles.placeholderTextColor}
                secureTextEntry={isPasswordSecure}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
                style={styles.inputsContainer}
                placeholder={'Enter Password Here'}
                icon={
                  <Ionicons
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
              {errors.password && touched.password && (
                <Text style={styles.errors}>{errors.password}</Text>
              )}
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate('ForgotPassword')}
              style={styles.forgetView}>
              <Text style={styles.forgetText}>Forget password?</Text>
            </TouchableOpacity>
            <Button
              textStyle={styles.btnText}
              loading={responseInfo?.isLoading}
              text={'SignIn'}
              style={styles.signInbutton}
              onPress={() => {
                handleSubmit();
              }}
            />
            <TouchableOpacity
              style={styles.googleView}
              onPress={() => signIn()}>
              <Image
                style={styles.auhenticLogo}
                source={{
                  uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlerAxwnEQTHrrsrJ16wInXEwfdrpRGgK6kA&usqp=CAU',
                }}
              />
              <Text style={styles.googleText}>Or SignIn with Google</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.footer}>
            <Text style={styles.bottomText}>Dont't Have an Account?</Text>

            <Button
              onPress={() => navigation.navigate('SignUp')}
              textStyle={styles.signUpBtnText}
              text={'SignUp'}
              style={styles.signupButton}
            />
          </View>
        </ScrollView>
      )}
    </Formik>
  );
};

export default SignIn;
