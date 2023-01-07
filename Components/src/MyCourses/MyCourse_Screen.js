import React from 'react';
import {styles} from '../MyCourses/styles';
import {Card} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import ICON from 'react-native-vector-icons/EvilIcons';
import Text from '../../Custom/CustomText';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
const MyCourse_Screen = ({navigation}) => {
  const Data = [
    {
      image:
        'https://newevolutiondesigns.com/images/freebies/colorful-background-1.jpg',
      Title: 'UIUX Design',
      Time: '1:10:5',
    },
    {
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFEX8pdP0d8KFmrmdGY_DooLk65Er_i2FZQ&usqp=CAU',
      Title: 'UIUX Design',
      Time: '1:10:5',
    },
    {
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoEBgEH6Gc71mQhNHvJq3IXupdfgUrVFf_fw&usqp=CAU',
      Title: 'UIUX Design',
      Time: '1:10:5',
    },
    {
      image:
        'https://newevolutiondesigns.com/images/freebies/colorful-background-1.jpg',
      Title: 'UIUX Design',
      Time: '1:10:5',
    },
    {
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFEX8pdP0d8KFmrmdGY_DooLk65Er_i2FZQ&usqp=CAU',
      Title: 'UIUX Design',
      Time: '1:10:5',
    },
    {
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoEBgEH6Gc71mQhNHvJq3IXupdfgUrVFf_fw&usqp=CAU',
      Title: 'UIUX Design',
      Time: '1:10:5',
    },
  ];
  return (
    <View style={styles.screenContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.bottomContainer}>
          <View style={styles.top_Icons}>
            <Text style={styles.text}>Hi Hamza</Text>
            <View style={styles.setWidth}>
              <Card style={styles.icon_card}>
                <TouchableOpacity>
                  <ICON name="cart" style={styles.icon} />
                </TouchableOpacity>
              </Card>
              <Card style={styles.icon_card}>
                <TouchableOpacity>
                  <ICON name="bell" style={styles.icon} />
                </TouchableOpacity>
              </Card>
            </View>
          </View>
          <Text style={styles.text2}>Lets Start Learning</Text>
        </View>
        <View style={styles.bottomContainer2}>
          <View style={styles.week_Row}>
            <Text style={styles.week_Row_txt1}>My Courses</Text>
          </View>
          <FlatList
            horizontal={true}
            contentContainerStyle={{marginLeft: 7, padding: 7}}
            showsHorizontalScrollIndicator={false}
            data={Data}
            renderItem={({item}) => {
              return (
                <View style={styles.container1}>
                  <View style={styles.container1_Image}>
                    <Image
                      source={{uri: item.image}}
                      style={styles.container1_Image}
                      imageStyle={{borderRadius: 25}}
                    />
                  </View>
                  <Card style={styles.nested_Card}>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('MyCourses2')}>
                      <Text style={styles.nested_Card_Text1}>{item.Title}</Text>
                      <Text style={styles.nested_Card_Text2}>{item.Time}</Text>
                    </TouchableOpacity>
                  </Card>
                </View>
              );
            }}
          />
          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>Previous items</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            contentContainerStyle={{marginLeft: 7, padding: 7}}
            data={Data}
            renderItem={({item}) => {
              return (
                <View style={styles.bottom_Card_Container}>
                  <View style={styles.cardView}>
                    <Image
                      source={{uri: item.image}}
                      style={styles.bottom_Card_Image}
                    />
                    <View style={styles.bottom_Card_Text}>
                      <Text numberOfLines={1} style={styles.bottom_Card_Text1}>
                        SEO like a pro
                      </Text>
                      <Text numberOfLines={1} style={styles.bottom_Card_Text2}>
                        {item.Title}
                      </Text>
                    </View>
                  </View>
                  <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
                </View>
              );
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default MyCourse_Screen;
