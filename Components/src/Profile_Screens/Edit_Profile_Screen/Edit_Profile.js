import React, {useState} from 'react';
import {styles} from '../Edit_Profile_Screen/styles';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Switch} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import ICONS from 'react-native-vector-icons/Feather';
import IcOnS from 'react-native-vector-icons/Fontisto';
import {COLORS} from '../../../Constants/Colors';

const Edit_Profile = ({navigation}) => {
  const [switchOn, setSwitchOn] = useState(false);
  const [switchon, setSwitchon] = useState(false);

  return (
    <ScrollView style={{backgroundColor: COLORS.Dark_White}}>
      <View style={styles.mainContainer}>
        <View style={styles.bottom_Container}>
          <Image
            style={styles.images}
            source={require('../../../../assets/face1.jpg')}
          />
          <Card style={styles.camera_Card}>
            <ICONS name="camera" style={styles.camera} />
          </Card>
          <Text style={styles.heading}>Personal Info </Text>
          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                height: 90,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Card style={styles.bottom_Card_person}>
                <TouchableOpacity>
                  <Icon
                    name="person-outline"
                    style={styles.bottom_Card_Person_Icon}
                  />
                </TouchableOpacity>
              </Card>
              <TouchableOpacity>
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>Brook Lyn</Text>
                </View>
              </TouchableOpacity>
            </View>
            <ICONS name="edit-3" style={styles.bottom_Card_Icon} />
          </View>
          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                height: 90,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Card style={styles.bottom_Card_person}>
                <TouchableOpacity>
                  <IcOnS name="email" style={styles.bottom_Card_Person_Icon} />
                </TouchableOpacity>
              </Card>
              <TouchableOpacity>
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>
                    brooklyn@gmail.com
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <ICONS name="edit-3" style={styles.bottom_Card_Icon} />
          </View>
          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                height: 90,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Card style={styles.bottom_Card_person}>
                <TouchableOpacity>
                  <ICONS name="phone" style={styles.bottom_Card_Person_Icon} />
                </TouchableOpacity>
              </Card>
              <TouchableOpacity>
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>(480)555-0103</Text>
                </View>
              </TouchableOpacity>
            </View>
            <ICONS name="edit-3" style={styles.bottom_Card_Icon} />
          </View>
          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                height: 90,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Card style={styles.bottom_Card_person}>
                <TouchableOpacity>
                  <ICONS name="lock" style={styles.bottom_Card_Person_Icon} />
                </TouchableOpacity>
              </Card>
              <TouchableOpacity>
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>*********</Text>
                </View>
              </TouchableOpacity>
            </View>
            <ICONS name="edit-3" style={styles.bottom_Card_Icon} />
          </View>
          <Text style={styles.heading}>Settings</Text>

          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                height: 90,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Card style={styles.bottom_Card_person}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Transaction History')}>
                  <IcOnS name="file-1" style={styles.bottom_Card_Person_Icon} />
                </TouchableOpacity>
              </Card>
              <TouchableOpacity>
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>Pages</Text>
                </View>
              </TouchableOpacity>
            </View>
            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </View>
          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                height: 90,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Card style={styles.bottom_Card_person}>
                <TouchableOpacity>
                  <Icon
                    name="notifications-outline"
                    style={styles.bottom_Card_Person_Icon}
                  />
                </TouchableOpacity>
              </Card>
              <TouchableOpacity>
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>
                    New Course Notification
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <Switch
              value={switchon}
              onValueChange={() => {
                setSwitchon(!switchon);
              }}
            />
          </View>
          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                height: 90,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Card style={styles.bottom_Card_person}>
                <TouchableOpacity>
                  <Icon
                    name="md-videocam-outline"
                    style={styles.bottom_Card_Person_Icon}
                  />
                </TouchableOpacity>
              </Card>
              <TouchableOpacity>
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>Study</Text>
                </View>
              </TouchableOpacity>
            </View>
            {/* <ICONS name="edit-3" style={styles.bottom_Card_Icon} />
             */}
            <Switch
              value={switchOn}
              onValueChange={() => {
                setSwitchOn(!switchOn);
              }}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default Edit_Profile;
