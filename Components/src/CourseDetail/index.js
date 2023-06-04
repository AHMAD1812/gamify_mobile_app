import React, {useEffect, useState} from 'react';
import {
  Image,
  ScrollView,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import Modal from 'react-native-modal';
import Snackbar from 'react-native-snackbar';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useSelector} from 'react-redux';
import {baseUrl} from '../../Constants';
import Text from '../../Custom/CustomText';
import {usePostMutation} from '../../Services';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const CourseDetail = ({navigation, route}) => {
  const reducerData = useSelector(state => state.reducer.token);
  const [isModal, setisModal] = useState(false);
  const [favouriteModal, setfavouriteModal] = useState(false);
  const [confirmationModal, setconfirmationModal] = useState(false);

  const [data, setData] = useState();
  const [favouriteFlag, setFavouriteFlag] = useState();
  const [addedCourseFlag, setAdded] = useState();
  const [courseAdd, courseResponse] = usePostMutation();
  const [courses, responseInfo] = usePostMutation();
  const [favourites, favouriteResponse] = usePostMutation();
  const [removefavourites, remFavouriteResponse] = usePostMutation();
  const handleModal = () => setisModal(!isModal);
  const handleFavouriteModal = () => setfavouriteModal(!favouriteModal);
  const handleConfirmationModal = () =>
    setconfirmationModal(!confirmationModal);

  const styles = useThemeAwareObject(createStyle);
  useEffect(() => {
    handleData();
  }, [favouriteFlag]);
  const handleData = async () => {
    let method = 'POST';
    let url = 'get_course_detail';
    let token = reducerData;
    let data = {course_id: route.params.data};
    try {
      let Temp = await courses({url, method, body: data, token}).unwrap();
      if (Temp.status == 200) {
        setAdded(Temp?.data?.added);
        setData(Temp?.data);
        setFavouriteFlag(Temp?.data?.favuorite);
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
        text: 'NetWork Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  const FavoriteList = async () => {
    let url = 'add_favourite_course';
    let method = 'POST';
    let token = reducerData;
    let Data = {course_id: data?.courses?.id};
    try {
      let Temp = await favourites({url, method, body: Data, token}).unwrap();

      if (Temp.status == 200) {
        handleFavouriteModal();
        setFavouriteFlag(true);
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
        text: 'NetWork Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  const RemoveFavourite = async () => {
    let url = 'remove_favourite_course';
    let method = 'POST';
    let token = reducerData;
    let Data = {course_id: data?.courses?.id};
    try {
      let Temp = await removefavourites({
        url,
        method,
        body: Data,
        token,
      }).unwrap();
      if (Temp.status == 200) {
        handleFavouriteModal();
        setFavouriteFlag(false);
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
        text: 'NetWork Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  const addCourse = async () => {
    let url = 'add_student_course';
    let method = 'POST';
    let data = {course_id: route.params.data};
    let token = reducerData;

    try {
      let Temp = await courseAdd({url, method, body: data, token}).unwrap();
      if (Temp.status == 200) {
        handleData();
        handleConfirmationModal();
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
        text: 'NetWork Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  return (
    <View style={styles.mainContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('MainScreen')}>
          <Ionicons name="ios-chevron-back" style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerName}>{data?.courses?.title}</Text>
      </View>
      <View style={styles.bottomContainer}>
        <Image
          source={{uri: baseUrl.base + data?.courses?.poster}}
          style={styles.image}
        />
        <View style={styles.containerIcons}>
          <Ionicons name="person-outline" style={styles.personIcon} />
          <Text numberOfLines={1} style={styles.instructorName}>
            By hamza
          </Text>
        </View>
        <View style={styles.timeView}>
          <Ionicons name="ios-time-outline" style={styles.personIcon} />
          <Text style={styles.courseTime}>{data?.courses?.playing_time}</Text>
        </View>

        <View style={styles.containerIcons}>
          <Ionicons name="folder" style={styles.icons} />
          <Text style={styles.containerText}>Description</Text>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.cardScrollView}>
        <Text style={styles.descriptionText}>{data?.courses?.description}</Text>
      </ScrollView>
      {responseInfo?.isLoading ? (
        <ActivityIndicator color={styles.indicatorColor} size="large" />
      ) : (
        <View style={styles.bottomButton}>
          {favouriteFlag ? (
            <TouchableOpacity
              onPress={() => {
                RemoveFavourite();
              }}
              style={[
                styles.addCartBtn,
                {backgroundColor: '#D21312', borderColor: '#D21312'},
              ]}>
              {remFavouriteResponse?.isLoading ? (
                <ActivityIndicator color={'white'} size="small" />
              ) : (
                <Text style={[styles.addcartText, {color: 'white'}]}>
                  Remove From Favourite
                </Text>
              )}
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => {
                FavoriteList();
              }}
              style={styles.addCartBtn}>
              {favouriteResponse.isLoading ? (
                <ActivityIndicator color={styles.indicatorColor} size="small" />
              ) : (
                <Text style={styles.addcartText}>Add to Favourite</Text>
              )}
            </TouchableOpacity>
          )}
          {addedCourseFlag ? (
            <TouchableOpacity
              disabled
              style={[
                styles.buyNowBtn,
                {backgroundColor: '#03C988', borderColor: '#03C988'},
              ]}>
              <Text style={styles.buyNowText}>Already Added</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => {
                handleModal();
              }}
              style={styles.buyNowBtn}>
              <Text style={styles.buyNowText}>Add Now</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
      {/* Add Now Modal */}
      <Modal onBackButtonPress={handleModal} isVisible={isModal}>
        <View style={styles.modal}>
          <View style={styles.text}>
            <Image
              style={styles.modalImage}
              source={require('../../../assets/images/Pendingsuccessred.png')}
            />
            <Text style={[styles.modalTextheading, {color: '#D21312'}]}>
              Confirmation!
            </Text>
            <Text style={styles.modalText}>
              Are you sure you want to Add this Course?
            </Text>
          </View>
          <View style={styles.modalButtonView}>
            <TouchableOpacity
              style={[
                styles.block,
                {backgroundColor: '#D21312', borderColor: '#D21312'},
              ]}
              onPress={() => {
                handleModal();
              }}>
              <Text style={styles.buttonTxt}>No</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.block,
                {backgroundColor: '#03C988', borderColor: '#03C988'},
              ]}
              onPress={() => {
                handleModal();
                addCourse();
              }}>
              <Text style={styles.buttonTxt}>Yes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {/* Favourite Modal */}

      <Modal
        onBackButtonPress={handleFavouriteModal}
        isVisible={favouriteModal}>
        <View style={styles.modal}>
          <View style={styles.text}>
            <Image
              style={styles.modalImage}
              source={require('../../../assets/images/Success.png')}
            />
            <Text style={styles.modalTextheading}>
              {!favouriteFlag ? 'Removed' : 'Added'}
            </Text>

            <Text style={styles.modalText}>
              {!favouriteFlag
                ? 'Course Remove from Your Favourite List'
                : 'Course Add to your Favourite List'}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.block}
            onPress={() => handleFavouriteModal()}>
            <Text style={[styles.buttonTxt, {color: 'black'}]}>Ok</Text>
          </TouchableOpacity>
        </View>
      </Modal>
      {/* Confirmation Modal */}
      <Modal
        onBackButtonPress={handleConfirmationModal}
        isVisible={confirmationModal}>
        <View style={styles.successfulmodal}>
          <View style={styles.text}>
            <Image
              style={styles.modalImage}
              source={require('../../../assets/images/Success.png')}
            />
            <Text style={[styles.modalTextheading, {color: '#03C988'}]}>
              Added
            </Text>
            <Text style={styles.modalText}>Course Added Successfully</Text>
          </View>
          <TouchableOpacity
            style={styles.block}
            onPress={() => {
              navigation.navigate('MyCourses');
            }}>
            <Text style={[styles.buttonTxt, {color: 'black'}]}>OK</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};
export default CourseDetail;
// props.navigation.navigate('HomeStack', {
//   screen: 'VoucherList',
// });
