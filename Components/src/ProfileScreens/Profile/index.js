import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Ionicons';
import Icons from 'react-native-vector-icons/MaterialIcons';
import Text from '../../../Custom/CustomText';
import {useThemeAwareObject} from '../../../Theme';
import createStyle from './styles';

const Profile = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.topView}>
        <Text style={styles.title}>Profile</Text>
      </View>
      <View style={styles.bottomContainer}>
        <View style={styles.firstRow}>
          <Image
            source={require('../../../../assets/faces/face1.jpg')}
            style={styles.userDp}
          />
          <View style={styles.nameView}>
            <Text numberOfLines={1} style={styles.name}>
              Hamza Shah
            </Text>
            <Text numberOfLines={1} style={styles.position}>
              Associate Editor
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
            <View style={{flexDirection: 'column'}}>
              <Text style={styles.pointText}>2 </Text>
              <Text style={styles.pointText}>Points</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.InfoView}>
        <View style={styles.infoContainer}>
          <View style={styles.iconView}>
            <Icon name="person-outline" style={styles.infoIcons} />
          </View>
          <View style={styles.infoTextView}>
            <Text style={styles.infoText}>Personal Information</Text>
          </View>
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
          <View style={styles.infoContainer}>
            <View style={styles.iconView}>
              <Icon name="log-out-outline" style={styles.infoIcons} />
            </View>
            <View style={styles.infoTextView}>
              <Text style={styles.infoText}>Log Out</Text>
            </View>
            <Icon name="arrow-forward" style={styles.infoIconArrow} />
          </View>
        </View>
      </View>
    </View>
  );
};

export default Profile;
