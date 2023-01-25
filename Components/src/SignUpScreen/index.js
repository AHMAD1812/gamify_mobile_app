import React, {useState} from 'react';
import createStyle from './styles';
import Icon from 'react-native-vector-icons/Ionicons';
import {useThemeAwareObject} from '../../Theme';
import Text from '../../Custom/CustomText';
import TextInput from '../../Custom/CustomTextInput';
import {View, ScrollView} from 'react-native';
import Button from '../../Custom/CustomButton';
import {Formik} from 'formik';
import * as yup from 'yup';
const signUpValidationSchema = yup.object().shape({
  fullName: yup.string().required('Full name is required'),
  email: yup
    .string()
    .email('Please enter valid email')
    .required('Email address is required'),
  password: yup
    .string()
    .min(8, ({min}) => `Password must be at least ${min} character`)
    .required('Password is required')
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
      'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character',
    ),
});

const SignUp = ({navigation}) => {
  const [agree, setAgree] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(true);
  const styles = useThemeAwareObject(createStyle);

  return (
    <Formik
      initialValues={{fullName: '', email: '', password: ''}}
      validateOnMount={true}
      validationSchema={signUpValidationSchema}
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
        <ScrollView style={styles.mainContainer}>
          <View style={styles.bottomContainer}>
            <Text style={styles.firstHeading}>Create New Account</Text>
            <Text style={styles.firstPara}>
              Create new Account if you don't have
            </Text>
            <View style={styles.textInputContainer}>
              <TextInput
                placeholderTextColor={styles.placeholderTextColor}
                style={styles.inputsContainer}
                onChangeText={handleChange('fullName')}
                onBlur={handleBlur('fullName')}
                value={values.fullName}
                placeholder={'Enter Name Here'}
              />
              {errors.fullName && touched.fullName && (
                <Text style={styles.errors}>{errors.fullName}</Text>
              )}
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
                style={styles.inputsContainer}
                secureTextEntry={passwordVisible}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
                placeholder={'Enter Password Here'}
                icon={
                  <Icon
                    name={passwordVisible ? 'eye-off' : 'eye-outline'}
                    onPress={() => {
                      passwordVisible
                        ? setPasswordVisible(false)
                        : setPasswordVisible(true);
                    }}
                    style={styles.eyeIcon}
                  />
                }
              />
              {errors.password && touched.password && (
                <Text style={styles.errors}>{errors.password}</Text>
              )}
            </View>

            <Button
              onPress={() => handleSubmit()}
              textStyle={styles.btnText}
              text={'SignUp'}
              style={styles.signInbutton}
            />
          </View>
          <View style={styles.footer}>
            <Text style={styles.bottomText}>Already Have an Account?</Text>

            <Button
              onPress={() => navigation.navigate('SignIn')}
              textStyle={styles.signUpBtnText}
              text={'SignIn'}
              style={styles.signupButton}
            />
          </View>
        </ScrollView>
      )}
    </Formik>
  );
};

export default SignUp;
