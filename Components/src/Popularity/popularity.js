import React from 'react';
import {Image, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {Card} from 'react-native-paper';
import {styles} from '../Popularity/styles';

const Popularity = ({navigation}) => {
  return (
    <ScrollView style={styles.screen_ScrollView}>
      <View style={styles.mainContainer}>
        <View style={styles.Main_Card} />

        <View style={styles.card1}>
          <View style={styles.firstRow}>
            <Image
              source={require('../../../assets/faces/face2.jpg')}
              style={styles.info_image}
            />
            <View style={styles.firstText}>
              <Text numberOfLines={1} style={styles.name}>
                Jammes Morris
              </Text>
              <Text numberOfLines={1} style={styles.title}>
                Associate Editor
              </Text>
            </View>
          </View>
          <View style={styles.card2}>
            <View style={styles.followersContainer}>
              <Text style={styles.txt}>21.2K</Text>
              <Text style={styles.txt2}>Followers</Text>
            </View>
            <View style={styles.followersContainer}>
              <Text style={styles.txt}>4.1K</Text>
              <Text style={styles.txt2}>Reviews</Text>
            </View>
            <View style={styles.followersContainer}>
              <Text style={styles.txt}>90K</Text>
              <Text style={styles.txt2}>Students</Text>
            </View>
          </View>
          <View style={styles.bottom_Button}>
            <TouchableOpacity
              onPress={() => navigation.navigate('VideoChat')}
              style={styles.bottom_Button1}>
              <Text style={styles.button_text1}>Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bottom_Button2}>
              <Text style={styles.button_text2}>Follow</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.lastContainer}>
          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>All Courses</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.bottom_Card}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1658204212985-e0126040f88f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=862&q=80',
              }}
              style={styles.bottom_Card_Image}
            />
            <View style={styles.bottom_Card_Text}>
              <Text style={styles.bottom_Card_Text1}>UI UX Course</Text>
              <Text style={styles.bottom_Card_Text2}>30h 15min</Text>
            </View>
            <Text style={styles.bottom_Card_Price}>$ 75.00</Text>
          </View>
          <View style={styles.bottom_Card}>
            <Image
              source={{
                uri: 'https://media.istockphoto.com/id/1280385511/photo/colorful-background.jpg?b=1&s=170667a&w=0&k=20&c=MuV8KwtwQ7Zc7wN5SoGyS0IcBKGCp8GvtQi-MwNdjzM=',
              }}
              style={styles.bottom_Card_Image}
            />
            <View style={styles.bottom_Card_Text}>
              <Text style={styles.bottom_Card_Text1}>Graphics Design</Text>
              <Text style={styles.bottom_Card_Text2}>30h 15min</Text>
            </View>
            <Text style={styles.bottom_Card_Price}>$ 25.00</Text>
          </View>
          <View style={styles.bottom_Card}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=876&q=80',
              }}
              style={styles.bottom_Card_Image}
            />
            <View style={styles.bottom_Card_Text}>
              <Text style={styles.bottom_Card_Text1}>Marketting</Text>
              <Text style={styles.bottom_Card_Text2}>30h 15min</Text>
            </View>
            <Text style={styles.bottom_Card_Price}>$ 60.00</Text>
          </View>
          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>Student Rating</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.horizontal_ScrollView}>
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
        </View>
        <View style={styles.lastContainer}>
          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>Student Review</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
          <View>
            <View style={styles.card_Review}>
              <Image
                source={require('../../../assets/faces/face1.jpg')}
                style={styles.Riview_Image}
              />
              <View style={styles.text}>
                <Text numberOfLines={1} style={styles.Riview_Name}>
                  Ahmad Imran
                </Text>
                <Text numberOfLines={3} style={styles.Riview_comment}>
                  This is so amazing! I really enjoyed this film,I hope the next
                  chapter will be released
                </Text>
              </View>
              <View style={styles.reviewView}>
                <Image
                  onPress={() => navigation.navigate('Courses')}
                  source={{
                    uri: 'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
                  }}
                  style={styles.star_Img}
                />
                <Text style={styles.ratings_Txt}>3.5</Text>
              </View>
            </View>
            <View style={styles.card_Review}>
              <Image
                source={require('../../../assets/faces/face1.jpg')}
                style={styles.Riview_Image}
              />
              <View style={styles.text}>
                <Text numberOfLines={1} style={styles.Riview_Name}>
                  Ali Arham
                </Text>
                <Text numberOfLines={3} style={styles.Riview_comment}>
                  This is so amazing! I really enjoyed this film,I hope the next
                  chapter will be released
                </Text>
              </View>
              <View style={styles.reviewView}>
                <Image
                  onPress={() => navigation.navigate('Courses')}
                  source={{
                    uri: 'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
                  }}
                  style={styles.star_Img}
                />
                <Text style={styles.ratings_Txt}>3.1</Text>
              </View>
            </View>
            <View style={styles.card_Review}>
              <Image
                source={require('../../../assets/faces/face1.jpg')}
                style={styles.Riview_Image}
              />
              <View style={styles.text}>
                <Text numberOfLines={1} style={styles.Riview_Name}>
                  Usman Pasha
                </Text>
                <Text numberOfLines={3} style={styles.Riview_comment}>
                  This is so amazing! I really enjoyed this film,I hope the next
                  chapter will be released
                </Text>
              </View>
              <View style={styles.reviewView}>
                <Image
                  onPress={() => navigation.navigate('Courses')}
                  source={{
                    uri: 'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
                  }}
                  style={styles.star_Img}
                />
                <Text style={styles.ratings_Txt}>2.9</Text>
              </View>
            </View>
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
