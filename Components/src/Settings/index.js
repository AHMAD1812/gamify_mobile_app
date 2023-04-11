import React, {useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Switch} from 'react-native-paper';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ProfilCard from '../../Custom/CustomProfileCard';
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
        <ProfilCard
          mainContainer={styles.bottomCardContainer}
          icon={
            <Ionicons
              name="document-text-outline"
              style={styles.bottomCardPersonIcon}
            />
          }
          iconView={styles.bottomCardperson}
          name={'Pages'}
        />

        <ProfilCard
          onPress={() => setSwitchOn(!switchOn)}
          mainContainer={styles.bottomCardContainer}
          icon={
            <Ionicons
              name="notifications-outline"
              style={styles.bottomCardPersonIcon}
            />
          }
          iconView={styles.bottomCardperson}
          name={'Course Notification'}
          rightIcon={
            <Switch
              style={styles.rightIcon}
              value={switchOn}
              textView={styles.textView}
              trackColor={{true: COLORS.Dark_Blue, false: COLORS.graycolor}}
              onValueChange={() => {
                setSwitchOn(!switchOn);
              }}
            />
          }
        />
        <ProfilCard
          onPress={() => setSwitchon(!switchon)}
          mainContainer={styles.bottomCardContainer}
          icon={
            <Ionicons
              name="md-videocam-outline"
              style={styles.bottomCardPersonIcon}
            />
          }
          iconView={styles.bottomCardperson}
          name={'Video Notification'}
          rightIcon={
            <Switch
              value={switchon}
              trackColor={{true: COLORS.Dark_Blue, false: COLORS.graycolor}}
              onValueChange={() => {
                setSwitchon(!switchon);
              }}
            />
          }
        />
      </View>
    </View>
  );
};

export default Settings;
