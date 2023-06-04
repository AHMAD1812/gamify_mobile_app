import {Formik} from 'formik';
import React, {useRef, useState} from 'react';
import {Alert, ScrollView, TouchableOpacity, View, Image} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import {Avatar} from 'react-native-elements';
import ImagePicker from 'react-native-image-crop-picker';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Snackbar from 'react-native-snackbar';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useDispatch, useSelector} from 'react-redux';
import * as yup from 'yup';
import Modal from 'react-native-modal';
import {baseUrl} from '../../../Constants';
import Button from '../../../Custom/CustomButton';
import Text from '../../../Custom/CustomText';
import TextInput from '../../../Custom/CustomTextInput';
import {usePostMutation} from '../../../Services';
import {setUser} from '../../../Store/Reducer';
import {useThemeAwareObject} from '../../../Theme';
import createStyle from './styles';

const editProfileSchema = yup.object().shape({
  full_name: yup.string().required('Name is required'),
  // profile_image: yup.mixed().required('Image Required'),
  gender: yup.string().required('Phone Number required'),
});

const EditProfile = ({navigation}) => {
  const Data = useSelector(state => state.reducer.user);
  const token = useSelector(state => state.reducer.token);

  const dispatch = useDispatch();
  const [editable, setEditable] = useState(false);
  const styles = useThemeAwareObject(createStyle);
  const [image, setImgPath] = useState();
  const [open, setOpen] = useState(false);
  const [EndModal, setEndModal] = useState(false);
  const handleEndModal = () => setEndModal(!EndModal);
  const [avatarIcon, setIcon] = useState();
  const [update, responseInfo] = usePostMutation();
  const [value, setValue] = useState(Data.gender);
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
        setImgPath(image);
        formikRef.current.setFieldValue('profile_image', image.path);
      });
    };
    const Gallery = () => {
      ImagePicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
      }).then(image => {
        setImgPath(image);
        formikRef.current.setFieldValue('profile_image', image.path);
      });
    };
  };

  const updateProfile = async data => {
    let formData = new FormData();
    if (image) {
      let obj = {};
      const newImageUri = 'file:/' + image.path.split('file:///').join('');
      obj['uri'] = newImageUri;
      obj['type'] = image.mime;
      obj['name'] = newImageUri.split('/').pop();
      formData.append('profile_image', obj);
    }
    data.gender = value.toLowerCase();
    formData.append('full_name', data.full_name);
    formData.append('gender', data.gender);
    formData.append('bio', data.bio);
    let url = 'update_profile';
    let method = 'POST';
    setEditable(false);
    try {
      let Temp = await update({url, method, body: formData, token}).unwrap();
      if (Temp.status == 200) {
        console.log("Temp.data::::::::",Temp?.data)
        let res=Temp.data;
        if(res?.biography){
          res.biography=res?.biography?res?.biography:"";
        }
        dispatch(setUser(res));
        setEndModal(true);
        // navigation.pop();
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
        text: 'Network Error ',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };

  return (
    <Formik
      innerRef={formikRef}
      initialValues={{
        full_name: Data.full_name,
        email: Data.email,
        password: '********',
        profile_image: Data.profile_img ? baseUrl.base + Data.profile_img : '',
        gender: Data.gender,
        bio: Data.biography,
      }}
      validationSchema={editProfileSchema}
      onSubmit={values => updateProfile(values)}>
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
          <View style={styles.topContainer}>
            <TouchableOpacity onPress={() => navigation.pop()}>
              <Ionicons name="ios-chevron-back" style={styles.backArrow} />
            </TouchableOpacity>
            <Text style={styles.topHeading}>Edit Profile</Text>
          </View>
          <View style={styles.bottomContainer}>
            <Avatar
              style={styles.avatarView}
              source={
                image
                  ? {uri: image.path}
                  : values.profile_image
                  ? {uri: values.profile_image}
                  : setIcon(true)
              }
              imageProps={styles.avatarImage}
              icon={
                avatarIcon && {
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
            {errors.profile_image && (
              <Text style={styles.imageError}>{errors.profile_image}</Text>
            )}
            <View style={styles.headingView}>
              <Text style={styles.heading}>Personal Info </Text>
              {!editable ? (
                <TouchableOpacity
                  onPress={() => {
                    setEditable(true);
                  }}>
                  <Ionicons
                    name="md-create-outline"
                    style={styles.bottomCardIcon}
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    setEditable(false);
                  }}>
                  <Ionicons name="md-close" style={styles.crossIcon} />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.bottomCardContainer}>
              <View style={styles.bottomCardperson}>
                <Ionicons
                  name="person-outline"
                  style={styles.bottomCardPersonIcon}
                />
              </View>
              {editable ? (
                <TextInput
                  editable={editable}
                  numberOfLines={1}
                  style={
                    !editable ? styles.bottomCardText1 : styles.bottomCardText2
                  }
                  textContainer={styles.inputContainer}
                  onChangeText={handleChange('full_name')}
                  onBlur={handleBlur('full_name')}
                  value={values.full_name}
                />
              ) : (
                <Text numberOfLines={1} style={styles.bioText}>
                  {values.full_name}
                </Text>
              )}
            </View>
            {errors.full_name && touched.full_name && (
              <Text style={styles.errors}>{errors.full_name}</Text>
            )}
            <View style={styles.bottomCardContainer}>
              <View style={styles.bottomCardperson}>
                <Ionicons
                  name="ios-mail-outline"
                  style={styles.bottomCardPersonIcon}
                />
              </View>
              <TextInput
                editable={false}
                numberOfLines={1}
                style={styles.bottomCardText1}
                textContainer={styles.inputContainer}
                keyboardType="email-address"
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                value={values.email}
              />
            </View>
            {errors.email && touched.email && (
              <Text style={styles.errors}>{errors.email}</Text>
            )}
            <View style={styles.bottomCardContainer}>
              <View style={styles.bottomCardperson}>
                <Ionicons
                  name="md-lock-closed-outline"
                  style={styles.bottomCardPersonIcon}
                />
              </View>
              <TextInput
                editable={false}
                numberOfLines={1}
                style={styles.bottomCardText1}
                textContainer={styles.inputContainer}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
              />
            </View>
            {errors.password && touched.password && (
              <Text style={styles.errors}>{errors.password}</Text>
            )}
            <View style={styles.bottomCardContainer}>
              <View style={styles.bottomCardperson}>
                <Ionicons
                  name="ios-people-outline"
                  style={styles.bottomCardPersonIcon}
                />
              </View>
              {!editable ? (
                <TextInput
                  editable={editable}
                  numberOfLines={1}
                  style={
                    !editable ? styles.bottomCardText1 : styles.bottomCardText2
                  }
                  textContainer={styles.inputContainer}
                  onChangeText={handleChange('gender')}
                  onBlur={handleBlur('gender')}
                  value={values.gender}
                />
              ) : (
                <DropDownPicker
                  open={open}
                  value={value}
                  items={items}
                  showTickIcon={false}
                  setOpen={setOpen}
                  setValue={setValue}
                  setItems={setItems}
                  containerStyle={styles.dropdownHeight}
                  dropDownContainerStyle={{
                    borderColor: styles.dropDownborderColor,
                    marginLeft: 19,
                    zIndex: 1,
                  }}
                  placeholder={Data.gender}
                  placeholderStyle={{
                    color: styles.dropDownColor,
                  }}
                  style={styles.dropdownStyle}
                />
              )}
            </View>
            <View style={styles.bioView}>
              <View style={styles.bottomCardperson}>
                <Ionicons
                  name="md-reader-outline"
                  style={styles.bottomCardPersonIcon}
                />
              </View>
              {editable ? (
                <TextInput
                  editable={editable}
                  numberOfLines={4}
                  scrollEnabled={true}
                  multiline={true}
                  style={
                    !editable ? styles.bottomCardText1 : styles.bottomCardText2
                  }
                  textContainer={styles.inputContainer}
                  onChangeText={handleChange('bio')}
                  onBlur={handleBlur('bio')}
                  value={values.bio}
                />
              ) : (
                <Text numberOfLines={4} style={styles.bioText}>
                  {values.bio}
                </Text>
              )}
            </View>
          </View>
          <Button
            onPress={() => {
              handleSubmit();
            }}
            loading={responseInfo?.isLoading}
            style={styles.footerBtn}
            textStyle={styles.btnText}
            text={'Confirm'}
          />
          <Modal onBackButtonPress={handleEndModal} isVisible={EndModal}>
            <View style={styles.modal}>
              <View style={styles.insideModalView}>
                <Image
                  style={styles.modalImage}
                  source={require('../../../../assets/images/Success.png')}
                />
                <Text style={[styles.modalTextheading, {color: '#03C988'}]}>
                  Success!
                </Text>
                <Text style={styles.modalText}>
                  Profile Updated Successfully
                </Text>
              </View>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => {
                  navigation.navigate('Profile'), setEndModal(false);
                }}>
                <Text style={styles.buttonTxt}>Ok</Text>
              </TouchableOpacity>
            </View>
          </Modal>
        </ScrollView>
      )}
    </Formik>
  );
};

export default EditProfile;
