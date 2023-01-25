import React, {useState} from 'react';
import {Image, ScrollView, View} from 'react-native';
import Button from '../../Custom/CustomButton';
import TextInput from '../../Custom/CustomTextInput';
import {useThemeAwareObject} from '../../Theme';
import Text from '../../Custom/CustomText';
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

  return (
    <Formik
      initialValues={{email: ''}}
      validateOnMount={true}
      validationSchema={forgetValidationSchema}
      onSubmit={values => navigation.navigate('VerificationScreen')}>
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
