import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import {FlatList, TextInput} from 'react-native-gesture-handler';
import {Card, Searchbar} from 'react-native-paper';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import ICON from 'react-native-vector-icons/EvilIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import Text from '../../Custom/CustomText';
import {styles} from './styles';
const MainScreen = ({navigation}) => {
  const Data = [
    {
      image:
        'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8YW5kcm9pZCUyMGFwcCUyMGRldmVsb3BtZW50fGVufDB8fDB8fA%3D%3D&w=1000&q=80',
      startimage:
        'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
      heading: 'Mobile Development ',
      name: 'Hamza Shah',
      rating: '4.9',
      Price: '$75.00',
    },
    {
      image:
        'https://images.unsplash.com/photo-1658204212985-e0126040f88f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=862&q=80',
      startimage:
        'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
      heading: 'UIUX Design',
      name: 'Ahmad Imran',
      rating: '4.5',
      Price: '$75.00',
    },
    {
      image:
        'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=876&q=80',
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
      title: 'Mobile Development',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8YW5kcm9pZCUyMGFwcCUyMGRldmVsb3BtZW50fGVufDB8fDB8fA%3D%3D&w=1000&q=80',
    },
    {
      title: 'Illustration',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://media.istockphoto.com/id/1141314072/photo/books-of-training-and-development-in-front-grey-wall.jpg?b=1&s=170667a&w=0&k=20&c=SKtEPltRjZ0BiQTpWXAa5hlDGgQBZsa0v0Swh5qbkX8=',
    },
    {
      title: 'UIUX Design',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://images.unsplash.com/photo-1658204212985-e0126040f88f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=862&q=80',
    },
    {
      title: 'Graphics Design',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://media.istockphoto.com/id/1280385511/photo/colorful-background.jpg?b=1&s=170667a&w=0&k=20&c=MuV8KwtwQ7Zc7wN5SoGyS0IcBKGCp8GvtQi-MwNdjzM=',
    },
    {
      title: 'Marketting',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=876&q=80',
    },
    {
      title: 'Article Writting',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://images.unsplash.com/photo-1657615291686-faf7df10b1c8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8OHx8QXJ0aWNhbCUyMFdyaXR0aW5nfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60',
    },
    {
      title: 'Web Development',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8V2ViJTIwRGV2ZWxvcG1lbnR8ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60',
    },
    {
      title: 'Python',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://media.istockphoto.com/id/1354397311/photo/top-view-of-laptop-with-text-python.jpg?b=1&s=170667a&w=0&k=20&c=8Umw4ppPIo6F9hySZBBTrhff6MRRLsqCbYw9juYZHrQ=',
    },
    {
      title: 'Artificial Intelligence',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://media.istockphoto.com/id/1387900612/photo/automation-data-analytic-with-robot-and-digital-visualization-for-big-data-scientist.jpg?b=1&s=170667a&w=0&k=20&c=y04l1VybMF6_DfQqJD9s675R9DCxGr9dOnGrFCDEpxI=',
    },
    {
      title: 'Advance  Web',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://media.istockphoto.com/id/1190110382/photo/social-media-concept.jpg?b=1&s=170667a&w=0&k=20&c=trmjbgLOUGPniqhG6CQzavR8gjV8_FIvFKUkZY_lRuo=',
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
            <View style={styles.search}>
              <Octicons
                onPress={() => navigation.navigate('SearchFile')}
                name="search"
                style={styles.searchIcon}
              />

              <TextInput style={styles.searchText} placeholder="Search" />
            </View>
            <TouchableOpacity
              style={{justifyContent: 'center'}}
              onPress={() => navigation.navigate('FilterScreen')}>
              <Octicons name="filter" style={styles.filter} />
            </TouchableOpacity>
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
                      onPress={() => navigation.navigate('Courses')}
                      source={{
                        uri: item.startimage,
                      }}
                      style={styles.star_Img}
                    />
                    <Text style={styles.ratings_Txt}>{item.rating}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.container1Image}
                    onPress={() => navigation.navigate('Courses')}>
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
            data={DATA}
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

export default MainScreen;
