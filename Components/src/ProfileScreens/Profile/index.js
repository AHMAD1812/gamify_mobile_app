import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Modal from 'react-native-modal';
import Snackbar from 'react-native-snackbar';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useDispatch, useSelector} from 'react-redux';
import {baseUrl} from '../../../Constants';
import Text from '../../../Custom/CustomText';
import ProfilCard from '../../../Custom/CustomProfileCard';
import {usePostMutation} from '../../../Services';
import {emptyToken} from '../../../Store/Reducer';
import {useThemeAwareObject} from '../../../Theme';
import {useIsFocused} from '@react-navigation/native';
import createStyle from './styles';
const Profile = ({navigation}) => {
  const data = useSelector(state => state.reducer.user);
  const styles = useThemeAwareObject(createStyle);
  const token = useSelector(state => state.reducer.token);
  const dispatch = useDispatch();
  const [isModal, setisModal] = useState(false);
  const [isdelete, setisdelete] = useState(false);

  const handleModal = () => setisModal(!isModal);
  const [logout, responseInfo] = usePostMutation();
  const [GetUser, UserResponseInfo] = usePostMutation();
  const [score, setScore] = useState();
  const isFocused = useIsFocused();

  useEffect(() => {
    isFocused && handleUser();
  }, [isFocused]);
  const handleData = async () => {
    handleModal;
    let url = 'logout';
    let method = 'GET';
    try {
      let Temp = await logout({url, method, token}).unwrap();
      if (Temp.status == 200) {
        dispatch(emptyToken(null));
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
  const handleUser = async () => {
    let url = 'get_user';
    let method = 'GET';
    try {
      let Temp = await GetUser({url, method, token}).unwrap();
      if (Temp.status == 200) {
        setScore(Temp?.data);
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
const deleteProfile=async()=>{
  let url = 'delete_account';
  let method = 'GET';
  try {
    let Temp = await GetUser({url, method, token}).unwrap();
    if (Temp.status == 200) {
      dispatch(emptyToken(null));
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
}
  useEffect(() => {
    handleUser();
  }, []);
  return (
    <>
      {UserResponseInfo?.isLoading ? (
        <ActivityIndicator
          size={'large'}
          color={styles?.indicatorColor}
          style={styles?.indicator}
        />
      ) : (
        <View
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={styles.mainContainer}>
          <View style={styles.topView}>
            <Text style={styles.title}>Profile</Text>
          </View>
          <View style={styles.bottomContainer}>
            <View style={styles.firstRow}>
              <Image
                source={
                  data.profile_img
                    ? {uri: baseUrl.base + data.profile_img}
                    : require('../../../../assets/images/user.png')
                }
                style={styles.userDp}
              />
              <View style={styles.nameView}>
                <Text numberOfLines={1} style={styles.name}>
                  {data.full_name}
                </Text>
                <Text numberOfLines={1} style={styles.position}>
                  {data.email}
                </Text>
              </View>
              <Ionicons
                onPress={() => navigation.navigate('EditProfile')}
                name="md-create-outline"
                style={styles.editIcon}
              />
            </View>
            <View style={styles.bottomContainerBtn}>
              <TouchableOpacity style={styles.enrolledBtn}>
                <Text style={styles.enrolledText}>
                  {score?.student_courses_count}
                </Text>
                <Text style={styles.enrolledText}>Enrolled</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.pointBtn}
                onPress={() => navigation.navigate('Points')}>
                <Text style={styles.pointText}>
                  {score?.student_courses_sum_score
                    ? score?.student_courses_sum_score
                    : '0'}
                </Text>
                <Text style={styles.pointText}>Points</Text>
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.InfoView}>
            <ProfilCard
              mainContainer={styles.mainView}
              onPress={() => navigation.navigate('Settings')}
              iconView={styles.iconView}
              icon={<Ionicons name="person-outline" style={styles.infoIcons} />}
              name={'Settings'}
              rightIcon={
                <Ionicons name="arrow-forward" style={styles.infoIconArrow} />
              }
            />
            <ProfilCard
              mainContainer={styles.mainView}
              iconView={styles.iconView}
              icon={
                <Ionicons name="stats-chart-outline" style={styles.infoIcons} />
              }
              onPress={()=>navigation.navigate("Points")}
              name={'Statistics'}
              rightIcon={
                <Ionicons name="arrow-forward" style={styles.infoIconArrow} />
              }
            />
            <ProfilCard
              mainContainer={styles.mainView}
              iconView={styles.iconView}
              onPress={() => navigation.navigate('ChangePassword')}
              icon={
                <Ionicons name="lock-closed-outline" style={styles.infoIcons} />
              }
              name={'Change Password'}
              rightIcon={
                <Ionicons name="arrow-forward" style={styles.infoIconArrow} />
              }
            />
            <ProfilCard
              mainContainer={styles.mainView}
              iconView={styles.iconView}
              onPress={()=>navigation.navigate("Support")}
              icon={<Ionicons name="help" style={styles.infoIcons} />}
              name={'Support'}
              rightIcon={
                <Ionicons name="arrow-forward" style={styles.infoIconArrow} />
              }
            />
            <ProfilCard
              mainContainer={styles.mainView}
              viewName={styles.infoDeleteText}
              iconView={styles.iconDeleteView}
              onPress={()=>{
                setisdelete(true),
                setisModal(true)
              }}
              icon={<Ionicons name="trash-outline" style={styles.deleteIcon} />}
              name={'Delete Profile'}
              rightIcon={
                <Ionicons name="arrow-forward" style={styles.deleteIconArrow} />
              }
            />
            <View style={styles.footerView}>
              <ProfilCard
                mainContainer={styles.mainView}
                onPress={() => setisModal(true)}
                iconView={styles.iconView}
                icon={
                  <Ionicons name="person-outline" style={styles.infoIcons} />
                }
                name={'Log Out'}
                rightIcon={
                  <Ionicons name="arrow-forward" style={styles.infoIconArrow} />
                }
              />
            </View>
          </ScrollView>
          <Modal onBackButtonPress={handleModal} isVisible={isModal}>
            <View style={styles.modal}>
              <View style={styles.insideModalView}>
                <Image
                  style={styles.alertImage}
                  resizeMode={'contain'}
                  source={require('../../../../assets/images/Alert.png')}
                />
                <Text style={styles.modalTextheading}>Warning !</Text>
                <Text style={styles.modalText}>
                  {isdelete?"Are you sure you want to Delete Account":"Are you sure you want to logout"}
                </Text>
              </View>
              <View style={styles.modalFooter}>
                <TouchableOpacity
                  style={styles.yesButton}
                  onPress={() =>{ 
                    isdelete?
                    deleteProfile():
                    handleData()
                  }}>
                  {responseInfo?.isLoading ? (
                    <ActivityIndicator
                      color={styles.indicatorColor}
                      size="small"
                    />
                  ) : (
                    <Text style={styles.yesText}>Yes</Text>
                  )}
                </TouchableOpacity>
                <TouchableOpacity style={styles.noButton} onPress={handleModal}>
                  <Text style={styles.buttonTxt}>No</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
      )}
    </>
  );
};

export default Profile;