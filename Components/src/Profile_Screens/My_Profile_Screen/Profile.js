import React, {useState} from 'react';
import {styles} from '../My_Profile_Screen/styles';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import ICONS from 'react-native-vector-icons/Feather';
import Icons from 'react-native-vector-icons/MaterialIcons';
import Text from '../../../Custom/CustomText';

const Profile = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.topView}>
        <Text style={styles.title}>Profile</Text>
      </View>
      <View style={styles.bottomContainer}>
        <View style={styles.profileView}>
          <View style={styles.firstRow}>
            <Image
              source={require('../../../../assets/faces/face1.jpg')}
              style={styles.dp}
            />
            <View style={styles.nameView}>
              <Text numberOfLines={1} style={styles.name}>
                Hamza Shah
              </Text>
              <Text numberOfLines={1} style={styles.position}>
                Associate Editor
              </Text>
            </View>
            <ICONS
              onPress={() => navigation.navigate('Edit_Profile')}
              name="edit-3"
              style={styles.editIcon}
            />
          </View>

          <View style={styles.bottomButton}>
            <TouchableOpacity style={styles.bottomButton1}>
              <View>
                <Text style={styles.buttontext1}>7 </Text>
                <Text style={styles.buttontext1}>Enrolled</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.bottomButton2}
              onPress={() => navigation.navigate('')}>
              <View style={{flexDirection: 'column'}}>
                <Text style={styles.buttontext2}>2 </Text>
                <Text style={styles.buttontext2}>Points</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={styles.lastContainer}>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <Icon name="person-outline" style={styles.bottomCardPersonIcon} />
          </View>
          <View style={styles.bottomCardText}>
            <Text style={styles.bottomCardText1}>Personal Information</Text>
          </View>
          <Icon name="arrow-forward" style={styles.bottomCardIcon} />
        </View>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <Icon
              name="stats-chart-outline"
              style={styles.bottomCardPersonIcon}
            />
          </View>
          <View style={styles.bottomCardText}>
            <Text style={styles.bottomCardText1}>Statistics</Text>
          </View>
          <Icon name="arrow-forward" style={styles.bottomCardIcon} />
        </View>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <Icon name="help" style={styles.bottomCardPersonIcon} />
          </View>
          <View style={styles.bottomCardText}>
            <Text style={styles.bottomCardText1}>Help</Text>
          </View>
          <Icon name="arrow-forward" style={styles.bottomCardIcon} />
        </View>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardDeleteperson}>
            <Icons name="delete-outline" style={styles.bottomCardDeleteIcon} />
          </View>
          <View style={styles.bottomCardText}>
            <Text style={styles.bottomCardDeleteText1}>Delete Profile</Text>
          </View>
          <Icon name="arrow-forward" style={styles.bottomCardDeleteIcon2} />
        </View>

        <View style={styles.footerView}>
          <View style={styles.bottomCardContainer}>
            <View style={styles.bottomCardperson}>
              <Icon
                name="log-out-outline"
                style={styles.bottomCardPersonIcon}
              />
            </View>
            <View style={styles.bottomCardText}>
              <Text style={styles.bottomCardText1}>Log Out</Text>
            </View>
            <Icon name="arrow-forward" style={styles.bottomCardIcon} />
          </View>
        </View>
      </View>
    </View>
  );
};

export default Profile;
