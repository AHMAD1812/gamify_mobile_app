import React, {useState} from 'react';
import {styles} from '../Edit_Profile_Screen/styles';
import {View, Image} from 'react-native';
import {Card, Switch} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import ICONS from 'react-native-vector-icons/Feather';
import IcOnS from 'react-native-vector-icons/Fontisto';
import {COLORS} from '../../../Constants/Colors';
import Text from '../../../Custom/CustomText';

const Edit_Profile = ({navigation}) => {
  const [switchOn, setSwitchOn] = useState(false);
  const [switchon, setSwitchon] = useState(false);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottomContainer}>
        <Image
          style={styles.images}
          source={require('../../../../assets/faces/face1.jpg')}
        />
        <View style={styles.cameraCard}>
          <ICONS name="camera" style={styles.camera} />
        </View>
        <View style={styles.headingView}>
          <Text style={styles.heading}>Personal Info </Text>
          <ICONS name="edit-3" style={styles.bottomCardIcon} />
        </View>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <Icon name="person-outline" style={styles.bottomCardPersonIcon} />
          </View>
          <View style={styles.bottomCardText}>
            <Text numberOfLines={1} style={styles.bottomCardText1}>
              Hamza Shah
            </Text>
          </View>
        </View>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <IcOnS name="email" style={styles.bottomCardPersonIcon} />
          </View>
          <View style={styles.bottomCardText}>
            <Text numberOfLines={1} style={styles.bottomCardText1}>
              gamifyUs@gmail.com
            </Text>
          </View>
        </View>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <ICONS name="phone" style={styles.bottomCardPersonIcon} />
          </View>
          <View style={styles.bottomCardText}>
            <Text numberOfLines={1} style={styles.bottomCardText1}>
              0320-1234567
            </Text>
          </View>
        </View>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <ICONS name="lock" style={styles.bottomCardPersonIcon} />
          </View>
          <View style={styles.bottomCardText}>
            <Text numberOfLines={1} style={styles.bottomCardText1}>
              Hamza123*
            </Text>
          </View>
        </View>

        <Text style={styles.heading}>Settings</Text>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <IcOnS name="file-1" style={styles.bottomCardPersonIcon} />
          </View>
          <View style={styles.bottomCardText}>
            <Text numberOfLines={1} style={styles.bottomCardText1}>
              Pages
            </Text>
          </View>
        </View>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <Icon
              name="notifications-outline"
              style={styles.bottomCardPersonIcon}
            />
          </View>
          <View style={styles.bottomCardTextToggle}>
            <Text numberOfLines={1} style={styles.bottomCardText1}>
              Course Notification
            </Text>
          </View>
          <Switch
            value={switchOn}
            trackColor={{true: COLORS.Dark_Blue, false: COLORS.graycolor}}
            onValueChange={() => {
              setSwitchOn(!switchOn);
            }}
          />
        </View>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <Icon
              name="md-videocam-outline"
              style={styles.bottomCardPersonIcon}
            />
          </View>
          <View style={styles.bottomCardTextToggle}>
            <Text numberOfLines={1} style={styles.bottomCardText1}>
              Video Notification
            </Text>
          </View>
          <Switch
            value={switchon}
            trackColor={{true: COLORS.Dark_Blue, false: COLORS.graycolor}}
            onValueChange={() => {
              setSwitchon(!switchon);
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default Edit_Profile;
