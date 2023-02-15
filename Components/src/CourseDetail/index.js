import React, {useEffect, useState} from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import Modal from 'react-native-modal';
import Snackbar from 'react-native-snackbar';
import ICONS from 'react-native-vector-icons/FontAwesome5';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useSelector} from 'react-redux';
import {baseUrl} from '../../Constants';
import Text from '../../Custom/CustomText';
import {usePostMutation} from '../../Services';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const CourseDetail = ({navigation, route}) => {
  const reducerData = useSelector(state => state.reducer.token);
  // console.log('Id::::::', route.params.data);
  const [isModal, setisModal] = useState(false);
  const [data, setData] = useState();
  console.log('CourseDetails:', data);
  const [courses, responseInfo] = usePostMutation();
  const handleModal = () => setisModal(!isModal);
  const styles = useThemeAwareObject(createStyle);
  useEffect(() => {
    handleData();
  }, []);
  const handleData = async () => {
    let method = 'POST';
    let url = 'get_course_detail';
    let token = reducerData;
    let data = {course_id: route.params.data};
    // console.log(method, url, token, data);
    try {
      let Temp = await courses({url, method, body: data, token}).unwrap();
      if (Temp.status == 200) {
        setData(Temp?.data);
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
          <Ionicons name="arrow-back-outline" style={styles.backArrow} />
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
          <ICONS name="clock" style={styles.personIcon} />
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
      <View style={styles.bottomButton}>
        <TouchableOpacity style={styles.addCartBtn}>
          <Text style={styles.addcartText}>Add To Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleModal()}
          style={styles.buyNowBtn}>
          <Text style={styles.buyNowText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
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

          <TouchableOpacity style={styles.block} onPress={handleModal}>
            <Text style={styles.buttonTxt}>Ok</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};
export default CourseDetail;
