import React, {useState} from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Ionicons';
import Icons from 'react-native-vector-icons/MaterialIcons';
import Text from '../../../Custom/CustomText';
import Snackbar from 'react-native-snackbar';
import Modal from 'react-native-modal';
import {useSelector, useDispatch} from 'react-redux';
import {usePostMutation} from '../../../Services';
import {useThemeAwareObject} from '../../../Theme';
import createStyle from './styles';
import {emptyToken} from '../../../Store/Reducer';
import {baseUrl} from '../../../Constants';
const Profile = ({navigation}) => {
  const data = useSelector(state => state.reducer.user);
  console.log('Profile Data', data);
  const styles = useThemeAwareObject(createStyle);
  const token = useSelector(state => state.reducer.token);
  const dispatch = useDispatch();
  const [isModal, setisModal] = useState(false);
  const handleModal = () => setisModal(!isModal);
  const [logout, responseInfo] = usePostMutation();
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
  return (
    <ScrollView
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
                : {
                    uri: 'https://files.softicons.com/download/application-icons/toolbar-icons-by-gentleface/png/512/user.png',
                  }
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
          <Feather
            onPress={() => navigation.navigate('EditProfile')}
            name="edit-3"
            style={styles.editIcon}
          />
        </View>

        <View style={styles.bottomContainerBtn}>
          <TouchableOpacity style={styles.enrolledBtn}>
            <View>
              <Text style={styles.enrolledText}>7 </Text>
              <Text style={styles.enrolledText}>Enrolled</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.pointBtn}
            onPress={() => navigation.navigate('')}>
            <TouchableOpacity
              onPress={() => navigation.navigate('Points')}
              style={{flexDirection: 'column'}}>
              <Text style={styles.pointText}>2 </Text>
              <Text style={styles.pointText}>Points</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.InfoView}>
        <View style={styles.infoContainer}>
          <View style={styles.iconView}>
            <Icon name="person-outline" style={styles.infoIcons} />
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Settings')}
            style={styles.infoTextView}>
            <Text style={styles.infoText}>Settings</Text>
          </TouchableOpacity>
          <Icon name="arrow-forward" style={styles.infoIconArrow} />
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.iconView}>
            <Icon name="stats-chart-outline" style={styles.infoIcons} />
          </View>
          <View style={styles.infoTextView}>
            <Text style={styles.infoText}>Statistics</Text>
          </View>
          <Icon name="arrow-forward" style={styles.infoIconArrow} />
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.iconView}>
            <Icon name="lock-closed-outline" style={styles.infoIcons} />
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('ChangePassword')}
            style={styles.infoTextView}>
            <Text style={styles.infoText}>Change Password</Text>
          </TouchableOpacity>
          <Icon name="arrow-forward" style={styles.infoIconArrow} />
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.iconView}>
            <Icon name="help" style={styles.infoIcons} />
          </View>
          <View style={styles.infoTextView}>
            <Text style={styles.infoText}>Help</Text>
          </View>
          <Icon name="arrow-forward" style={styles.infoIconArrow} />
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.iconDeleteView}>
            <Icons name="delete-outline" style={styles.deleteIcon} />
          </View>
          <View style={styles.infoTextView}>
            <Text style={styles.infoDeleteText}>Delete Profile</Text>
          </View>
          <Icon name="arrow-forward" style={styles.deleteIconArrow} />
        </View>
        <View style={styles.footerView}>
          <TouchableOpacity
            onPress={() => setisModal(true)}
            style={styles.infoContainer}>
            <View style={styles.iconView}>
              <Icon name="log-out-outline" style={styles.infoIcons} />
            </View>
            <View style={styles.infoTextView}>
              <Text style={styles.infoText}>Log Out</Text>
            </View>
            <Icon name="arrow-forward" style={styles.infoIconArrow} />
          </TouchableOpacity>
        </View>
      </View>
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
              Are you sure you want to logout
            </Text>
          </View>
          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={styles.yesButton}
              onPress={() => handleData()}>
              <Text style={styles.yesText}>Yes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.noButton} onPress={handleModal}>
              <Text style={styles.buttonTxt}>No</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default Profile;
