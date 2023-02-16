import React, {useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Switch} from 'react-native-paper';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../../Constants/Colors';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const Settings = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);
  const [switchOn, setSwitchOn] = useState(false);
  const [switchon, setSwitchon] = useState(false);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.topContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="arrow-back-outline" style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.topHeading}>Settings</Text>
      </View>
      <View style={styles.bottomContainer}>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <Fontisto name="file-1" style={styles.bottomCardPersonIcon} />
          </View>
          <View style={styles.bottomCardText}>
            <Text numberOfLines={1} style={styles.bottomCardText1}>
              Pages
            </Text>
          </View>
        </View>
        <View style={styles.bottomCardContainer}>
          <View style={styles.bottomCardperson}>
            <Ionicons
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
            <Ionicons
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

export default Settings;
