import React, {useState, useEffect} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Text from '../../Custom/CustomText';
import {usePostMutation} from '../../Services';
import Button from '../../Custom/CustomButton';
import Snackbar from 'react-native-snackbar';
import createStyle from './styles';
import {useThemeAwareObject} from '../../Theme';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import * as yup from 'yup';
import {Formik} from 'formik';

const loginValidationSchema = yup.object().shape({
  code: yup.string().min(5).required('Please enter Full OTP'),
});
const Varification = ({navigation, route}) => {
  // console.log('Route::', route.params.email);
  const CELL_COUNT = 6;
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const styles = useThemeAwareObject(createStyle);
  const [verify, verifyResponse] = usePostMutation();
  const [resend, resendResponse] = usePostMutation();
  const [SVerify, signupverifyResponse] = usePostMutation();
  const [SResend, signupresendResponse] = usePostMutation();
  // console.log('SignupResend', signupresendResponse);
  const verifyData = async data => {
    let url = 'verify_forgot_password_code';
    let method = 'POST';
    try {
      data.email = route.params.email;
      let Temp = await verify({url, method, body: data}).unwrap();
      // console.log('Temp::', Temp);
      if (Temp.status == 200) {
        // console.log('data:::', data.email);
        navigation.navigate('SetPassword', {email: data.email});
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
        text: 'Netwrok Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  const resendData = async () => {
    let url = 'resend_forgot_password_otp';
    let method = 'POST';
    let data = {email: route.params.email};
    try {
      let Temp = await resend({url, method, body: data}).unwrap();
      if (Temp.status == 200) {
        Alert.alert('Alert Title', `Your code is ${Temp.data.reset_password}`, [
          {
            text: 'Ok',
          },
        ]);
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
  const signupResend = async () => {
    let url = 'resend_otp';
    let method = 'POST';
    let data = {email: route.params.email};
    try {
      let Temp = await SResend({url, method, body: data}).unwrap();
      // console.log('Temp', Temp);
      if (Temp.status == 200) {
        Alert.alert('Alert Title', `Your code is ${Temp.data.otp}`, [
          {
            text: 'Ok',
          },
        ]);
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
  const signupVerify = async data => {
    // signup-verify
    let data1 = {
      user_id: route.params.user_id,
      otp: data.code,
      email: route.params.email,
    };

    let url = 'verify_email';
    let method = 'POST';
    data.user_id = route.params.user_id;
    // data.otp = data.code;
    try {
      let Temp = await SVerify({url, method, body: data1}).unwrap();
      console.log('Temp:', Temp);
      if (Temp.status == 200) {
        navigation.navigate('Categories', {
          token: Temp?.data?.access_token,
          user: Temp?.data?.user,
        });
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
  useEffect(() => {
    Alert.alert('Alert Title', `Your code is ${route.params.otp}`, [
      {
        text: 'Ok',
      },
    ]);
  }, []);
  return (
    <Formik
      initialValues={{
        code: '',
      }}
      validateOnMount={true}
      validationSchema={loginValidationSchema}
      onSubmit={values => {
        !route.params.check ? verifyData(values) : signupVerify(values);
      }}>
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        touched,
        errors,
        isValid,
        setFieldValue,
      }) => (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          style={styles.mainContainer}>
          <View style={styles.bottomContainer}>
            <Image
              style={styles.image}
              source={require('../../../assets/images/verification.png')}
            />
            <View>
              <Text style={styles.heading}>Varification</Text>
              <Text style={styles.para}>You will get OTP via Email</Text>
            </View>
            <CodeField
              ref={ref}
              {...props}
              // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
              value={value}
              onChangeText={value => {
                setValue(value);
                setFieldValue('code', value);
              }}
              onBlur={handleBlur('code')}
              cellCount={CELL_COUNT}
              rootStyle={styles.codeFieldRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={({index, symbol, isFocused}) => (
                <Text
                  key={index}
                  style={[styles.cell, isFocused && styles.focusCell]}
                  onLayout={getCellOnLayoutHandler(index)}>
                  {symbol || (isFocused ? <Cursor /> : null)}
                </Text>
              )}
            />
            {errors.code && touched.code && (
              <Text style={styles.errors}>{errors.code}</Text>
            )}
            <View style={styles.textView}>
              <Text style={styles.verification}>
                Did't Recieve the verification code?{' '}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setValue('');
                  !route.params.check ? resendData() : signupResend();
                }}>
                <Text style={styles.resendTxt}>Resend</Text>
              </TouchableOpacity>
            </View>

            <Button
              onPress={() => {
                handleSubmit();
              }}
              textStyle={styles.verifyBtnText}
              text={'Verify'}
              loading={
                verifyResponse?.isLoading || signupverifyResponse?.isLoading
              }
              style={styles.verifyButton}
            />
          </View>
        </ScrollView>
      )}
    </Formik>
  );
};

export default Varification;
