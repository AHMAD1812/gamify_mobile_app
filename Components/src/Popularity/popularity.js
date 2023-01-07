import React, {useState} from 'react';
import {styles} from '../Popularity/styles';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';

const Popularity = ({navigation}) => {
  return (
    <ScrollView style={styles.screen_ScrollView}>
      <View style={styles.mainContainer}>
        <Card style={styles.Main_Card}></Card>
        <View style={styles.bottom_Container}>
          <Card style={styles.card1}>
            <View style={styles.bottom_Context_Container}>
              <View style={styles.firstRow}>
                <Image
                  source={require('../../../assets/gamify.png')}
                  style={styles.info_image}
                />
                <View style={{flexDirection: 'column'}}>
                  <Text style={styles.name}>Jammes Morris</Text>
                  <Text style={styles.title}>Associate Editor</Text>
                </View>
              </View>
              <View style={styles.card2}>
                <View style={{flexDirection: 'column'}}>
                  <Text style={styles.txt}>21.2K</Text>
                  <Text style={styles.txt2}>Followers</Text>
                </View>
                <View style={{flexDirection: 'column'}}>
                  <Text style={styles.txt}>4.1K</Text>
                  <Text style={styles.txt2}>Reviews</Text>
                </View>
                <View style={{flexDirection: 'column'}}>
                  <Text style={styles.txt}>90K</Text>
                  <Text style={styles.txt2}>Total Student</Text>
                </View>
              </View>
              <View style={styles.bottom_Button}>
                <TouchableOpacity style={styles.bottom_Button1}>
                  <Text style={styles.button_text1}>Chat</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.bottom_Button2}
                  onPress={() => navigation.navigate('Filter')}>
                  <Text style={styles.button_text2}>Follow</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Card>
        </View>
        <View style={styles.lastContainer}>
          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>All Courses</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
          <Card style={styles.bottom_Card}>
            <TouchableOpacity style={styles.bottom_Card_Container}>
              <Image
                source={{
                  uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
                }}
                style={styles.bottom_Card_Image}
              />
              <View style={styles.bottom_Card_Text}>
                <Text style={styles.bottom_Card_Text1}>UI UX Course</Text>
                <Text style={styles.bottom_Card_Text2}>30h 15min</Text>
              </View>
              <Text style={styles.bottom_Card_Price}>$75.00</Text>
            </TouchableOpacity>
          </Card>
          <Card style={styles.bottom_Card}>
            <TouchableOpacity style={styles.bottom_Card_Container}>
              <Image
                source={{
                  uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
                }}
                style={styles.bottom_Card_Image}
              />
              <View style={styles.bottom_Card_Text}>
                <Text style={styles.bottom_Card_Text1}>UI UX Course</Text>
                <Text style={styles.bottom_Card_Text2}>30h 15min</Text>
              </View>
              <Text style={styles.bottom_Card_Price}>$75.00</Text>
            </TouchableOpacity>
          </Card>
          <Card style={styles.bottom_Card}>
            <TouchableOpacity style={styles.bottom_Card_Container}>
              <Image
                source={{
                  uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
                }}
                style={styles.bottom_Card_Image}
              />
              <View style={styles.bottom_Card_Text}>
                <Text style={styles.bottom_Card_Text1}>UI UX Course</Text>
                <Text style={styles.bottom_Card_Text2}>30h 15min</Text>
              </View>
              <Text style={styles.bottom_Card_Price}>$75.00</Text>
            </TouchableOpacity>
          </Card>
          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>Student Rating</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView horizontal={true} style={styles.horizontal_ScrollView}>
          <TouchableOpacity style={styles.top_Button}>
            <Image
              source={{
                uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
              }}
              style={styles.categories_Image}
            />
            <Text style={styles.categories_Text}>Satisfied</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.top_Button}>
            <Image
              source={{
                uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
              }}
              style={styles.categories_Image}
            />
            <Text style={styles.categories_Text}>Neutral</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.top_Button}>
            <Image
              source={{
                uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
              }}
              style={styles.categories_Image}
            />
            <Text style={styles.categories_Text}>Poor</Text>
          </TouchableOpacity>
        </ScrollView>
        <View style={styles.lastContainer}>
          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>Student Review</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
          <View>
            <Card style={styles.card_Review}>
              <View style={styles.horizontal_review}>
                <Image
                  source={require('../../../assets/faces/face1.jpg')}
                  style={styles.Riview_Image}
                />
                <Text style={styles.Riview_Name}>Hamza Shah</Text>
                <Text style={styles.Riview_Time}>2 days ago</Text>
              </View>
              <Text style={styles.Riview_comment}>
                This is so amazing! I really enjoyed this film,I hope the next
                chapter will be released
              </Text>
            </Card>
            <Card style={styles.card_Review}>
              <View style={styles.horizontal_review}>
                <Image
                  source={require('../../../assets/faces/face1.jpg')}
                  style={styles.Riview_Image}
                />
                <Text style={styles.Riview_Name}>Ahmad Imran</Text>
                <Text style={styles.Riview_Time}>2 days ago</Text>
              </View>
              <Text style={styles.Riview_comment}>
                This is so amazing! I really enjoyed this film,I hope the next
                chapter will be released
              </Text>
            </Card>
            <Card>
              <View style={styles.horizontal_review}>
                <Image
                  source={require('../../../assets/faces/face1.jpg')}
                  style={styles.Riview_Image}
                />
                <Text style={styles.Riview_Name}>Farhan Tariq</Text>
                <Text style={styles.Riview_Time}>2 days ago</Text>
              </View>
              <Text style={styles.Riview_comment}>
                This is so amazing! I really enjoyed this film,I hope the next
                chapter will be released
              </Text>
            </Card>
            <Text style={styles.week_Row_txt1}>Connect Here</Text>
            <View style={styles.connect_Images}>
              <Image
                source={{
                  uri: 'https://cdn-icons-png.flaticon.com/512/124/124021.png',
                }}
                style={styles.connect_Image}
              />
              <Image
                source={{
                  uri: 'https://cdn-icons-png.flaticon.com/512/174/174857.png',
                }}
                style={styles.connect_Image}
              />
              <Image
                source={{
                  uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Facebook-icon-1.png/640px-Facebook-icon-1.png',
                }}
                style={styles.connect_Image}
              />
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default Popularity;
