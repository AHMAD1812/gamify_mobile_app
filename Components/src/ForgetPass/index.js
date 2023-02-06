import React, {useState} from 'react';
import {Image, ScrollView, View, ActivityIndicator} from 'react-native';
import Button from '../../Custom/CustomButton';
import TextInput from '../../Custom/CustomTextInput';
import {useThemeAwareObject} from '../../Theme';
import Text from '../../Custom/CustomText';
import Snackbar from 'react-native-snackbar';
import {usePostMutation} from '../../Services';
import createStyle from './styles';
import {Formik} from 'formik';
import * as yup from 'yup';
const forgetValidationSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter valid email')
    .required('Email address is required'),
});
const Forgot_Password = ({navigation}) => {
  const [agree, setAgree] = useState(false);
  const styles = useThemeAwareObject(createStyle);
  const [PostApi, responseInfo] = usePostMutation();
  const handleData = async data => {
    let url = 'send_forgot_password_code';
    let method = 'POST';
    try {
      let Temp = await PostApi({url, method, body: data});
      console.log('Temp', Temp);
      if (Temp.data.status == 200) {
        // console.log('OTP,EMAIL', Temp.data.data.email);
        navigation.navigate('VerificationScreen', {
          email: Temp.data.data.email,
          otp: Temp.data.data.reset_password,
        });
      } else {
        Snackbar.show({
          text: Temp?.data?.message,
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

  return (
    <Formik
      initialValues={{email: ''}}
      validateOnMount={true}
      validationSchema={forgetValidationSchema}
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
          style={styles.mainContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.bottomContainer}>
            <Image
              style={styles.image}
              source={require('../../../assets/images/forgotpasssword.png')}
            />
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
            <Button
              onPress={() => handleSubmit()}
              textStyle={styles.btnText}
              loading={responseInfo?.isLoading}
              text={'Send Code'}
              style={styles.sendButton}
            />
          </View>
        </ScrollView>
      )}
    </Formik>
  );
};

export default Forgot_Password;
