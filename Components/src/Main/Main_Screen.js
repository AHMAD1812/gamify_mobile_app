import React, {useState} from 'react';
import {styles} from '../Main/styles';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import ICON from 'react-native-vector-icons/EvilIcons';
import {Card, Searchbar} from 'react-native-paper';
import Text from '../../Custom/CustomText';
import {FlatList} from 'react-native-gesture-handler';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
const Main_Screen = ({navigation}) => {
  const Data = [
    {
      image:
        'https://newevolutiondesigns.com/images/freebies/colorful-background-1.jpg',
      startimage:
        'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
      heading: 'Mobile Development ',
      name: 'Hamza Shah',
      rating: '4.9',
      Price: '$75.00',
    },
    {
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFEX8pdP0d8KFmrmdGY_DooLk65Er_i2FZQ&usqp=CAU',
      startimage:
        'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
      heading: 'UIUX Design',
      name: 'Ahmad Imran',
      rating: '4.5',
      Price: '$75.00',
    },
    {
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoEBgEH6Gc71mQhNHvJq3IXupdfgUrVFf_fw&usqp=CAU',
      startimage:
        'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
      heading: 'Marketing',
      name: 'Farhan Tariq',
      rating: '4.0',
      Price: '$75.00',
    },
  ];
  const DATA = [
    {
      title: 'Web Design and analysis',
      image:
        'https://newevolutiondesigns.com/images/freebies/colorful-background-1.jpg',
    },
    {
      title: 'Illustration',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFEX8pdP0d8KFmrmdGY_DooLk65Er_i2FZQ&usqp=CAU',
    },
    {
      title: 'UIUX Design',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFEX8pdP0d8KFmrmdGY_DooLk65Er_i2FZQ&usqp=CAU',
    },
    {
      title: 'Graphics Design',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFEX8pdP0d8KFmrmdGY_DooLk65Er_i2FZQ&usqp=CAU',
    },
    {
      title: 'Marketting',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRstUU4apM_Nyc0Pw0fFdavFn-agmIDVILVIQ&usqp=CAU',
    },
    {
      title: 'Article Writting',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoEBgEH6Gc71mQhNHvJq3IXupdfgUrVFf_fw&usqp=CAU',
    },
    {
      title: 'Web Development',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoEBgEH6Gc71mQhNHvJq3IXupdfgUrVFf_fw&usqp=CAU',
    },
    {
      title: 'Python',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFEX8pdP0d8KFmrmdGY_DooLk65Er_i2FZQ&usqp=CAU',
    },
    {
      title: 'Artificial Intelligence',
      image:
        'https://newevolutiondesigns.com/images/freebies/colorful-background-1.jpg',
    },
    {
      title: 'Advance  Web',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoEBgEH6Gc71mQhNHvJq3IXupdfgUrVFf_fw&usqp=CAU',
    },
  ];
  const Courses = [
    {
      Time: '4:00',
      Price: '$75.00',
      title: 'Web Design',
      image:
        'https://newevolutiondesigns.com/images/freebies/colorful-background-1.jpg',
    },
    {
      Time: '39:00',
      Price: '$75.00',
      title: 'Illustration',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFEX8pdP0d8KFmrmdGY_DooLk65Er_i2FZQ&usqp=CAU',
    },
    {
      Time: '45:00',
      title: 'UI UX Design',
      Price: '$75.00',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFEX8pdP0d8KFmrmdGY_DooLk65Er_i2FZQ&usqp=CAU',
    },
    {
      Time: '1:10:2',
      title: 'Graphic Design',
      Price: '$75.00',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFEX8pdP0d8KFmrmdGY_DooLk65Er_i2FZQ&usqp=CAU',
    },
    {
      Time: '60:00',
      title: 'Marketing',
      Price: '$75.00',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRstUU4apM_Nyc0Pw0fFdavFn-agmIDVILVIQ&usqp=CAU',
    },
    {
      Time: '4:10:5',
      title: 'Article Writting',
      Price: '$75.00',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoEBgEH6Gc71mQhNHvJq3IXupdfgUrVFf_fw&usqp=CAU',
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
          <View style={styles.searchbar}>
            <Searchbar
              style={styles.search}
              onIconPress={() => navigation.navigate('Search_File')}
              placeholder="Search Topic/Courses"
              allowFontScaling={false}
            />
          </View>
        </View>
        <View style={styles.bottomContainer2}>
          <View style={styles.week_Row}>
            <Text style={styles.week_Row_txt1}>This Week</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            style={styles.scrollView}
            horizontal={true}
            data={Data}
            contentContainerStyle={{marginLeft: 7, padding: 7}}
            showsHorizontalScrollIndicator={false}
            renderItem={({item}) => {
              return (
                <View style={styles.container1}>
                  <View style={styles.ratings}>
                    <Image
                      onPress={() => navigation.navigate('videoplayer')}
                      source={{
                        uri: item.startimage,
                      }}
                      style={styles.star_Img}
                    />
                    <Text style={styles.ratings_Txt}>{item.rating}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.container1Image}
                    onPress={() => navigation.navigate('videoplayer')}>
                    <Image
                      source={{uri: item.image}}
                      style={styles.container1_Image}
                    />
                  </TouchableOpacity>
                  <Text numberoflines={3} style={styles.conatiner1_Heading}>
                    {item.heading}
                  </Text>
                  <Text style={styles.conatiner1_Txt1}>{item.name}</Text>
                  <Text style={styles.conatiner1_Price}>{item.Price}</Text>
                </View>
              );
            }}
          />
          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>Categories</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            contentContainerStyle={{marginLeft: 7, padding: 7}}
            data={DATA}
            showsHorizontalScrollIndicator={false}
            style={styles.categories_ScrollView}
            horizontal={true}
            renderItem={({item}) => {
              return (
                <View style={styles.categoriesView}>
                  <TouchableOpacity style={styles.top_Button}>
                    <Image
                      source={{uri: item.image}}
                      style={styles.categories_Image}
                    />
                    <Text style={styles.categories_Text}>{item.title}</Text>
                  </TouchableOpacity>
                </View>
              );
            }}
          />

          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>Popular Courses</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={Courses}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              marginLeft: 7,
              padding: 7,
              marginTop: wp(3),
            }}
            renderItem={({item}) => {
              return (
                <View style={styles.bottom_Card_Container}>
                  <Image
                    source={{uri: item.image}}
                    style={styles.bottom_Card_Image}
                  />
                  <View style={styles.titleView}>
                    <Text numberOfLines={1} style={styles.bottom_Card_Text1}>
                      {item.title}
                    </Text>
                  </View>
                  <Text style={styles.bottom_Card_Text2}>{item.Time}</Text>
                </View>
              );
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Main_Screen;
