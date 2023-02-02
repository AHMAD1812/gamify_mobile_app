import React, {useState} from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import Modal from 'react-native-modal';
import ICONS from 'react-native-vector-icons/FontAwesome5';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const CourseDetail = ({navigation, route}) => {
  const [isModal, setisModal] = useState(false);
  const handleModal = () => setisModal(!isModal);
  const styles = useThemeAwareObject(createStyle);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('MainScreen')}>
          <Ionicons name="arrow-back-outline" style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerName}>{route.params.Data.heading}</Text>
      </View>
      <View style={styles.bottomContainer}>
        <Image
          source={{
            uri: route.params.Data.image,
          }}
          style={styles.image}
        />
        <View style={styles.containerCourseTime}>
          <View style={styles.containerIcons}>
            <Ionicons name="person-outline" style={styles.personIcon} />
            <Text numberOfLines={1} style={styles.instructorName}>
              By {route.params.Data.name}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('VideoChat')}
            style={styles.containerIcons}>
            <Ionicons name="paper-plane" style={styles.icons} />
            <Text style={styles.containerText}>chat</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.timeView}>
          <ICONS name="clock" style={styles.personIcon} />
          <Text style={styles.courseTime}>2h 30m</Text>
        </View>

        <View style={styles.containerIcons}>
          <Ionicons name="folder" style={styles.icons} />
          <Text style={styles.containerText}>Description</Text>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.cardScrollView}>
        <Text style={styles.descriptionText}>
          Android is a mobile operating system based on a modified version of
          the Linux kernel and other open-source software, designed primarily
          for touchscreen mobile devices such as smartphones and tablets.
          Android is a mobile operating system based on a modified version of
          the Linux kernel and other open-source software, designed primarily
          for touchscreen mobile devices such as smartphones and tablets.
          Android is a mobile operating system based on a modified version of
          the Linux kernel and other open-source software, designed primarily
          for touchscreen mobile devices such as smartphones and tablets.
          Android is a mobile operating system based on a modified version of
          the Linux kernel and other open-source software, designed primarily
          for touchscreen mobile devices such as smartphones and tablets.
        </Text>
      </ScrollView>
      <View style={styles.bottomButton}>
        <TouchableOpacity style={styles.addCartBtn}>
          <Text style={styles.addcartText}>Add Cart</Text>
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
