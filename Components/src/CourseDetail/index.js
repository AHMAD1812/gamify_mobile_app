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
  const [data, setData] = useState();
  const [favouriteFlag, setFavouriteFlag] = useState();
  const [courses, responseInfo] = usePostMutation();
  const [favourites, favouriteResponse] = usePostMutation();
  const [removefavourites, remFavouriteResponse] = usePostMutation();
  const handleModal = () => setisModal(!isModal);
  const handleFavouriteModal = () => setfavouriteModal(!favouriteModal);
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
        setData(Temp?.data);
        console.log('Temp:::', Temp?.data);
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
    console.log('TOken', reducerData);
    console.log('COurse Id', data?.courses?.id);
    let Data = {course_id: data?.courses?.id};
    try {
      let Temp = await favourites({url, method, body: Data, token}).unwrap();
      console.log('Outside Temp  ', Temp);

      if (Temp.status == 200) {
        console.log('Api Hit  ', Temp);
        handleFavouriteModal();
        setFavouriteFlag(true);
      } else {
        console.log('ELSE ERROR');
      }
    } catch (e) {
      console.log(e);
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
        console.log('API HIT', Temp);
        handleFavouriteModal();
        setFavouriteFlag(false);
      } else {
        console.log('Else Error');
      }
    } catch (e) {
      console.log(e);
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
        <View style={styles.containerCourseTime}>
          <View style={styles.containerIcons}>
            <Ionicons name="person-outline" style={styles.personIcon} />
            <Text numberOfLines={1} style={styles.instructorName}>
              By hamza
            </Text>
          </View>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Chat', {
                id: data?.courses?.creator_id,
                username: 'hamza',
              })
            }
            style={styles.containerIcons}>
            <Ionicons name="paper-plane" style={styles.icons} />
            <Text style={styles.containerText}>chat</Text>
          </TouchableOpacity>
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
                {backgroundColor: 'red', borderColor: 'red'},
              ]}>
              <Text style={[styles.addcartText, {color: 'white'}]}>
                Remove From Favourite
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => {
                FavoriteList();
              }}
              style={styles.addCartBtn}>
              <Text style={styles.addcartText}>Add to Favourite</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={() => handleModal()}
            style={styles.buyNowBtn}>
            <Text style={styles.buyNowText}>Add Now</Text>
          </TouchableOpacity>
        </View>
      )}
      <Modal onBackButtonPress={handleModal} isVisible={isModal}>
        <View style={styles.modal}>
          <View style={styles.text}>
            <Image
              style={styles.modalImage}
              source={{
                uri: 'https://freepngimg.com/save/107722-verified-badge-facebook-free-download-png-hd/940x930',
              }}
            />
            <Text style={styles.modalTextheading}>Sucess!</Text>
            <Text style={styles.modalText}>
              Course Add to your List successfully
            </Text>
          </View>

          <TouchableOpacity
            style={styles.block}
            onPress={() => {
              handleModal();
            }}>
            <Text style={styles.buttonTxt}>Ok</Text>
          </TouchableOpacity>
        </View>
      </Modal>
      <Modal
        onBackButtonPress={handleFavouriteModal}
        isVisible={favouriteModal}>
        <View style={styles.modal}>
          <View style={styles.text}>
            <Image
              style={styles.modalImage}
              source={{
                uri: 'https://freepngimg.com/save/107722-verified-badge-facebook-free-download-png-hd/940x930',
              }}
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
            <Text style={styles.buttonTxt}>Ok</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};
export default CourseDetail;
