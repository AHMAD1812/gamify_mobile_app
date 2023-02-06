import React, {useState, useRef} from 'react';
import {Formik} from 'formik';
import {Image, ScrollView, TouchableOpacity, View, Alert} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Text from '../../../Custom/CustomText';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import TextInput from '../../../Custom/CustomTextInput';
import DropDownPicker from 'react-native-dropdown-picker';
import Button from '../../../Custom/CustomButton';
import {useThemeAwareObject} from '../../../Theme';
import createStyle from './styles';
import * as yup from 'yup';
import ImagePicker from 'react-native-image-crop-picker';
import {Avatar} from 'react-native-elements';
import {useSelector, useDispatch} from 'react-redux';

const signUpValidationSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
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
  userImage: yup.mixed().required('Image Required'),
  phoneNumber: yup
    .string()
    .min(11, ({min}) => `Number must be at least ${min} numbers`)
    .required('Phone Number required'),
});

const EditProfile = ({navigation}) => {
  const data = useSelector(state => state.reducer.user);
  console.log('data', data);
  const [editable, setEditable] = useState(false);
  const styles = useThemeAwareObject(createStyle);
  const [image, setImgPath] = useState();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    {label: 'Male', value: 'Male'},
    {label: 'Female', value: 'Female'},
    {label: 'Other', value: 'other'},
  ]);

  const formikRef = useRef('');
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
        name: data.full_name,
        email: data.email,
        password: data.password,
        userImage: data.profile_img,
        phoneNumber: '0320-1234567',
        bio: data.biography,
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
        <ScrollView style={styles.mainContainer}>
          <View style={styles.topContainer}>
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <Ionicons name="arrow-back-outline" style={styles.backArrow} />
            </TouchableOpacity>
            <Text style={styles.topHeading}>Edit Profile</Text>
          </View>
          <View style={styles.bottomContainer}>
            <Avatar
              style={styles.avatarView}
              source={image && {uri: image}}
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
              <Text style={styles.imageError}>{errors.userImage}</Text>
            )}
            <View style={styles.headingView}>
              <Text style={styles.heading}>Personal Info </Text>
              <TouchableOpacity
                onPress={() => {
                  setEditable(true);
                }}>
                <Feather name="edit-3" style={styles.bottomCardIcon} />
              </TouchableOpacity>
            </View>
            <View style={styles.bottomCardContainer}>
              <View style={styles.bottomCardperson}>
                <Ionicons
                  name="person-outline"
                  style={styles.bottomCardPersonIcon}
                />
              </View>
              <TextInput
                editable={editable}
                numberOfLines={1}
                style={
                  !editable ? styles.bottomCardText1 : styles.bottomCardText2
                }
                textContainer={styles.inputContainer}
                onChangeText={handleChange('name')}
                onBlur={handleBlur('name')}
                value={values.name}
              />
            </View>
            {errors.name && touched.name && (
              <Text style={styles.errors}>{errors.name}</Text>
            )}
            <View style={styles.bottomCardContainer}>
              <View style={styles.bottomCardperson}>
                <Fontisto name="email" style={styles.bottomCardPersonIcon} />
              </View>
              <View style={styles.bottomCardText}>
                <TextInput
                  editable={editable}
                  numberOfLines={1}
                  style={
                    !editable ? styles.bottomCardText1 : styles.bottomCardText2
                  }
                  textContainer={styles.inputContainer}
                  keyboardType="email-address"
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  value={values.email}
                />
              </View>
            </View>
            {errors.email && touched.email && (
              <Text style={styles.errors}>{errors.email}</Text>
            )}
            <View style={styles.bottomCardContainer}>
              <View style={styles.bottomCardperson}>
                <Feather name="phone" style={styles.bottomCardPersonIcon} />
              </View>
              <View style={styles.bottomCardText}>
                <TextInput
                  editable={editable}
                  numberOfLines={1}
                  style={
                    !editable ? styles.bottomCardText1 : styles.bottomCardText2
                  }
                  textContainer={styles.inputContainer}
                  onChangeText={handleChange('phoneNumber')}
                  onBlur={handleBlur('phoneNumber')}
                  value={values.phoneNumber}
                />
              </View>
            </View>
            {errors.phoneNumber && touched.phoneNumber && (
              <Text style={styles.errors}>{errors.phoneNumber}</Text>
            )}
            <View style={styles.bottomCardContainer}>
              <View style={styles.bottomCardperson}>
                <Feather name="lock" style={styles.bottomCardPersonIcon} />
              </View>
              <View style={styles.bottomCardText}>
                <TextInput
                  editable={editable}
                  numberOfLines={1}
                  style={
                    !editable ? styles.bottomCardText1 : styles.bottomCardText2
                  }
                  textContainer={styles.inputContainer}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                />
              </View>
            </View>
            {errors.password && touched.password && (
              <Text style={styles.errors}>{errors.password}</Text>
            )}

            <View style={styles.bottomCardContainer}>
              <View style={styles.bottomCardperson}>
                <Feather name="clipboard" style={styles.bottomCardPersonIcon} />
              </View>
              <View style={styles.bottomCardText}>
                <TextInput
                  editable={editable}
                  numberOfLines={1}
                  style={
                    !editable ? styles.bottomCardText1 : styles.bottomCardText2
                  }
                  textContainer={styles.inputContainer}
                  onChangeText={handleChange('bio')}
                  onBlur={handleBlur('bio')}
                  value={values.bio}
                />
              </View>
            </View>

            <DropDownPicker
              open={open}
              value={value}
              items={items}
              showTickIcon={false}
              setOpen={setOpen}
              setValue={setValue}
              setItems={setItems}
              containerStyle={styles.dropdownHeight}
              dropDownContainerStyle={{borderColor: styles.dropDownborderColor}}
              placeholder="Gender"
              placeholderStyle={{
                color: styles.dropDownColor,
              }}
              style={styles.dropdownStyle}
            />
          </View>
          <Button
            onPress={() => setEditable(false)}
            style={styles.footerBtn}
            textStyle={styles.btnText}
            text={'Confirm'}
          />
        </ScrollView>
      )}
    </Formik>
  );
};

export default EditProfile;
