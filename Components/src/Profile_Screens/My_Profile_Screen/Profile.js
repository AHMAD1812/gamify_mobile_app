import React, {useState} from 'react';
import {styles} from '../My_Profile_Screen/styles';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import ICONS from 'react-native-vector-icons/Feather';
import IcOnS from 'react-native-vector-icons/Octicons';

const Profile = ({navigation}) => {
  return (
    <ScrollView>
      <View style={styles.mainContainer}>
        <Card style={styles.Main_Card}>
          <View style={{justifyContent: 'space-between'}}>
            <Text style={styles.title}>Profile</Text>
          </View>
        </Card>
        <View style={styles.bottom_Container}>
          <Card style={styles.card1}>
            <View style={styles.bottom_Context_Container}>
              <View style={styles.firstRow}>
                <Image
                  source={require('../../../../assets/face1.jpg')}
                  style={styles.info_image}
                />
                <View style={{flexDirection: 'column', marginRight: 30}}>
                  <Text style={styles.name}>Hamza Shah</Text>
                  <Text style={styles.position}>Associate Editor</Text>
                </View>
                <ICONS
                  onPress={() => navigation.navigate('Edit_Profile')}
                  name="edit-3"
                  style={styles.edit_Icon}
                />
              </View>

              <View style={styles.bottom_Button}>
                <TouchableOpacity style={styles.bottom_Button1}>
                  <View>
                    <Text style={styles.button_text1}>7 </Text>
                    <Text style={styles.button_text1}>Enrolled</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.bottom_Button2}
                  onPress={() => navigation.navigate('')}>
                  <View style={{flexDirection: 'column'}}>
                    <Text style={styles.button_text2}>2 </Text>
                    <Text style={styles.button_text2}>Certificates</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </Card>
        </View>
        <View style={styles.lastContainer}>
          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                width: 250,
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
                  <Text style={styles.bottom_Card_Text1}>
                    Personal Information
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </View>

          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                width: 250,
                height: 90,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Card style={styles.bottom_Card_person}>
                <TouchableOpacity>
                  <IcOnS
                    name="history"
                    style={styles.bottom_Card_Person_Icon}
                  />
                </TouchableOpacity>
              </Card>
              <TouchableOpacity>
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>
                    Transaction History
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </View>

          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                width: 250,
                height: 90,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Card style={styles.bottom_Card_person}>
                <TouchableOpacity>
                  <ICONS
                    name="pie-chart"
                    style={styles.bottom_Card_Person_Icon}
                  />
                </TouchableOpacity>
              </Card>
              <TouchableOpacity>
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>Statistics</Text>
                </View>
              </TouchableOpacity>
            </View>

            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </View>
          <View style={styles.bottom_Card_Container}>
            <View
              style={{
                width: 250,
                height: 90,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Card style={styles.bottom_Card_person}>
                <TouchableOpacity>
                  <ICONS
                    name="pie-chart"
                    style={styles.bottom_Card_Person_Icon}
                  />
                </TouchableOpacity>
              </Card>
              <TouchableOpacity
                onPress={() => navigation.navigate('How can we help you')}>
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text_Logout}>Help</Text>
                </View>
              </TouchableOpacity>
            </View>

            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </View>
          <View style={{marginTop: 30}}>
            <View style={styles.bottom_Card_Container}>
              <View
                style={{
                  width: 250,
                  height: 90,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Card style={styles.bottom_Card_person}>
                  <TouchableOpacity>
                    <ICONS
                      name="log-out"
                      style={styles.bottom_Card_Person_Icon}
                    />
                  </TouchableOpacity>
                </Card>
                <TouchableOpacity>
                  <View style={styles.bottom_Card_Text}>
                    <Text style={styles.bottom_Card_Text_Logout}>Logout</Text>
                  </View>
                </TouchableOpacity>
              </View>
              <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default Profile;
