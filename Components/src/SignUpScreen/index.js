import React, {useState, useRef} from 'react';
import createStyle from './styles';
import Icon from 'react-native-vector-icons/Ionicons';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Snackbar from 'react-native-snackbar';
import {useThemeAwareObject} from '../../Theme';
import {Avatar} from 'react-native-elements';
import Text from '../../Custom/CustomText';
import {usePostMutation} from '../../Services';
import ImagePicker from 'react-native-image-crop-picker';
import TextInput from '../../Custom/CustomTextInput';
import {View, ScrollView, ActivityIndicator, Image, Alert} from 'react-native';
import Button from '../../Custom/CustomButton';
import {Formik} from 'formik';
import * as yup from 'yup';
const signUpValidationSchema = yup.object().shape({
  full_name: yup.string().required('Full name is required'),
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
  userImage: yup.mixed(),
});

const SignUp = ({navigation}) => {
  const [passwordVisible, setPasswordVisible] = useState(true);
  const styles = useThemeAwareObject(createStyle);
  const [image, setImgPath] = useState();
  const [signUp, setSignUp] = useState(true);
  const formikRef = useRef('');

  const [PostApi, responseInfo] = usePostMutation();

  const handleData = async data => {
    let formData = new FormData();
    if (image) {
      let obj = {};
      const newImageUri = 'file:/' + image.path.split('file:///').join('');
      obj['uri'] = newImageUri;
      obj['type'] = image.mime;
      obj['name'] = newImageUri.split('/').pop();
      formData.append('profile_image', obj);
    }
    formData.append('email', data.email);
    formData.append('full_name', data.full_name);
    formData.append('password', data.password);
    let url = 'register';
    let method = 'POST';
    // console.log('formData._parts', formData._parts);
    try {
      let Temp = await PostApi({url, method, body: formData}).unwrap();
      console.log('Temp::', Temp);
      if (Temp.status == 200) {
        navigation.navigate('VerificationScreen', {
          check: signUp,
          email: Temp.data.email,
          user_id: Temp.data.id,
          otp: Temp.data.otp,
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
      console.log(e);
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };

  const gotoPickImage = async () => {
    Alert.alert('Profile Picture', 'Choose an Option', [
      {text: 'Camera', onPress: () => OnCamera()},
      {text: 'Gallery', onPress: () => Gallery()},
      {text: 'Cancel', onPress: () => {}},
    ]);
    const OnCamera = () => {
      ImagePicker.openCamera({
        width: 300,
        height: 400,
        cropping: true,
      }).then(image => {
        console.log(image);
        setImgPath(image);
        formikRef.current.setFieldValue('userImage', image.path);
      });
    };
    const Gallery = () => {
      ImagePicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
      }).then(image => {
        setImgPath(image);
        formikRef.current.setFieldValue('userImage', image.path);
      });
    };
  };
  return (
    <Formik
      innerRef={formikRef}
      initialValues={{
        full_name: '',
        email: '',
        password: '',
        userImage: '',
      }}
      // validateOnMount={true}
      validationSchema={signUpValidationSchema}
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
            <Text style={styles.firstHeading}>Create New Account</Text>
            <Text style={styles.firstPara}>
              Create new Account if you don't have
            </Text>
            <Avatar
              style={styles.avatarView}
              source={image && {uri: image.path}}
              imageProps={styles.avatarImage}
              icon={
                !image && {
                  name: 'person-outline',
                  type: 'Ionicons',
                  color: styles.avatarIcon,
                  size: hp(6),
                }
              }>
              <Avatar.Accessory
                onPress={() => {
                  gotoPickImage();
                }}
                style={styles.cameraView}
                iconStyle={styles.cameraIcon}
                name="camera-alt"
                type="Ionicons"
              />
            </Avatar>
            {errors.userImage && (
              <Text style={[styles.errors, styles.imageError]}>
                {errors.userImage}
              </Text>
            )}
            <View style={styles.textInputContainer}>
              <TextInput
                placeholderTextColor={styles.placeholderTextColor}
                style={styles.inputsContainer}
                onChangeText={handleChange('full_name')}
                onBlur={handleBlur('full_name')}
                value={values.full_name}
                placeholder={'Enter Name Here'}
              />
              {errors.full_name && touched.full_name && (
                <Text style={styles.errors}>{errors.full_name}</Text>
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
              loading={responseInfo?.isLoading}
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
