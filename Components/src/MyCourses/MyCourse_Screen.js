import React from 'react';
import {styles} from '../MyCourses/styles';
import {Card} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import ICON from 'react-native-vector-icons/EvilIcons';

import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
} from 'react-native';
const MyCourse_Screen = ({navigation}) => {
  return (
    <ScrollView style={{height: 1700}}>
      <View style={styles.mainContainer}>
        <View style={styles.bottomContainer}>
          <View style={styles.top_Icons}>
            <Text style={styles.text}>Hi Hamza,</Text>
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
          <ScrollView style={styles.scrollView} horizontal={true}>
            <View style={styles.container1}>
              <Card style={styles.cards}>
                <ImageBackground
                  source={require('../../../assets/UIUXDesign.jpg')}
                  style={styles.container1_Image}
                  imageStyle={{borderRadius: 25}}
                />
                <Card style={styles.nested_Card}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('MyCourses2')}>
                    <Text style={styles.nested_Card_Text1}>UI UX Basic</Text>
                    <Text style={styles.nested_Card_Text2}>3 of 5 Chapter</Text>
                  </TouchableOpacity>
                </Card>
              </Card>
            </View>
            <View style={styles.container1}>
              <Card style={styles.cards}>
                <ImageBackground
                  source={require('../../../assets/ArticleWritting.jpg')}
                  style={styles.container1_Image}
                  imageStyle={{borderRadius: 25}}
                />
                <Card style={styles.nested_Card}>
                  <TouchableOpacity onPress={() => navigation.navigate('')}>
                    <Text style={styles.nested_Card_Text1}>Canva</Text>
                    <Text style={styles.nested_Card_Text2}>2 of 6 Chapter</Text>
                  </TouchableOpacity>
                </Card>
              </Card>
            </View>
            <View style={styles.container1}>
              <Card style={styles.cards}>
                <ImageBackground
                  source={require('../../../assets/GraphicDesign.jpg')}
                  style={styles.container1_Image}
                  imageStyle={{borderRadius: 25}}
                />
                <Card style={styles.nested_Card}>
                  <TouchableOpacity onPress={() => navigation.navigate('')}>
                    <Text style={styles.nested_Card_Text1}>Android</Text>
                    <Text style={styles.nested_Card_Text2}>1 of 4 Chapter</Text>
                  </TouchableOpacity>
                </Card>
              </Card>
            </View>
          </ScrollView>
          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>Previous items</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>

          <Card style={styles.bottom_Card}>
            <TouchableOpacity style={styles.bottom_Card_Container}>
              <View
                style={{
                  width: 250,
                  height: 90,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Image
                  source={require('../../../assets/webDesign.jpg')}
                  style={styles.bottom_Card_Image}
                />
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>SEO like a pro</Text>
                  <Text style={styles.bottom_Card_Text2}>25% done</Text>
                </View>
              </View>
              <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
            </TouchableOpacity>
          </Card>
          <Card style={styles.bottom_Card}>
            <TouchableOpacity style={styles.bottom_Card_Container}>
              <View
                style={{
                  width: 270,
                  height: 90,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Image
                  source={require('../../../assets/UIUXDesign.jpg')}
                  style={styles.bottom_Card_Image}
                />
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>Android School</Text>
                  <Text style={styles.bottom_Card_Text2}>25% done</Text>
                </View>
              </View>
              <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
            </TouchableOpacity>
          </Card>
          <Card style={styles.bottom_Card}>
            <TouchableOpacity style={styles.bottom_Card_Container}>
              <View
                style={{
                  width: 250,
                  height: 90,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Image
                  source={require('../../../assets/Illustration.jpg')}
                  style={styles.bottom_Card_Image}
                />
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>Color Theory</Text>
                  <Text style={styles.bottom_Card_Text2}>25% done</Text>
                </View>
              </View>
              <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
            </TouchableOpacity>
          </Card>
          <Card style={styles.bottom_Card}>
            <TouchableOpacity style={styles.bottom_Card_Container}>
              <View
                style={{
                  width: 280,
                  height: 90,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Image
                  source={require('../../../assets/Marketing.jpg')}
                  style={styles.bottom_Card_Image}
                />
                <View style={styles.bottom_Card_Text}>
                  <Text style={styles.bottom_Card_Text1}>Social Marketing</Text>
                  <Text style={styles.bottom_Card_Text2}>25% done</Text>
                </View>
              </View>
              <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
            </TouchableOpacity>
          </Card>
        </View>
      </View>
    </ScrollView>
  );
};

export default MyCourse_Screen;
