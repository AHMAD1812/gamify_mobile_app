import React, {useState} from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import ICONS from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/Ionicons';
import Modal from 'react-native-modal';
import {COLORS} from '../../Constants/Colors';
import Text from '../../Custom/CustomText';
import {styles} from '../Courses/styles';
const Courses = ({navigation}) => {
  const [isModal, setisModal] = useState(false);
  const handleModal = () => setisModal(!isModal);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottom_Container}>
        <TouchableOpacity>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8YW5kcm9pZCUyMGFwcCUyMGRldmVsb3BtZW50fGVufDB8fDB8fA%3D%3D&w=1000&q=80',
            }}
            style={styles.image}
          />
        </TouchableOpacity>
        <View style={styles.headingView}>
          <Text style={styles.firstHeading}>App Development</Text>
          <View style={styles.containerCourseTime}>
            <ICONS name="clock" size={20} color={COLORS.Orangecolor} />
            <Text style={styles.courseTime}>2h 30m</Text>
          </View>
        </View>
        <View style={styles.container_LFC}>
          <TouchableOpacity style={styles.container_Icons}>
            <Icon name="folder" style={styles.icons} />
            <Text style={styles.container_Text}>Description</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('VideoChat')}
            style={styles.container_Icons}>
            <Icon name="paper-plane" style={styles.icons} />

            <Text style={styles.container_Text}>chat</Text>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.card_ScrollView}>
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
      <View style={styles.bottom_Button}>
        <TouchableOpacity style={styles.bottom_Button1}>
          <Text style={styles.button_text1}>Add Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleModal()}
          style={styles.bottom_Button2}>
          <Text style={styles.button_text2}>Buy Now</Text>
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
            <Text style={styles.modalText}>Course Add to your List</Text>
          </View>

          <TouchableOpacity style={styles.block} onPress={handleModal}>
            <Text style={styles.buttonTxt}>Ok</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default Courses;
