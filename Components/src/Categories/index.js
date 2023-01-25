import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const Categories = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);
  const DATA = [
    {
      title: 'Mobile Development',
      image:
        'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8YW5kcm9pZCUyMGFwcCUyMGRldmVsb3BtZW50fGVufDB8fDB8fA%3D%3D&w=1000&q=80',
    },
    {
      title: 'Illustration',
      image:
        'https://media.istockphoto.com/id/1141314072/photo/books-of-training-and-development-in-front-grey-wall.jpg?b=1&s=170667a&w=0&k=20&c=SKtEPltRjZ0BiQTpWXAa5hlDGgQBZsa0v0Swh5qbkX8=',
    },
    {
      title: 'UIUX Design',
      image:
        'https://images.unsplash.com/photo-1658204212985-e0126040f88f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=862&q=80',
    },
    {
      title: 'Graphics Design',
      image:
        'https://media.istockphoto.com/id/1280385511/photo/colorful-background.jpg?b=1&s=170667a&w=0&k=20&c=MuV8KwtwQ7Zc7wN5SoGyS0IcBKGCp8GvtQi-MwNdjzM=',
    },
    {
      title: 'Marketting',
      image:
        'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=876&q=80',
    },
    {
      title: 'Article Writting',
      image:
        'https://images.unsplash.com/photo-1657615291686-faf7df10b1c8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8OHx8QXJ0aWNhbCUyMFdyaXR0aW5nfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60',
    },
    {
      title: 'Web Development',
      image:
        'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8V2ViJTIwRGV2ZWxvcG1lbnR8ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60',
    },
    {
      title: 'Python',
      image:
        'https://media.istockphoto.com/id/1354397311/photo/top-view-of-laptop-with-text-python.jpg?b=1&s=170667a&w=0&k=20&c=8Umw4ppPIo6F9hySZBBTrhff6MRRLsqCbYw9juYZHrQ=',
    },
    {
      title: 'Artificial Intelligence',
      image:
        'https://media.istockphoto.com/id/1387900612/photo/automation-data-analytic-with-robot-and-digital-visualization-for-big-data-scientist.jpg?b=1&s=170667a&w=0&k=20&c=y04l1VybMF6_DfQqJD9s675R9DCxGr9dOnGrFCDEpxI=',
    },
    {
      title: 'Advance  Web',
      image:
        'https://media.istockphoto.com/id/1190110382/photo/social-media-concept.jpg?b=1&s=170667a&w=0&k=20&c=trmjbgLOUGPniqhG6CQzavR8gjV8_FIvFKUkZY_lRuo=',
    },
  ];
  return (
    <View style={styles.mainContainer}>
      <Text style={styles.first_Heading}>Choose Categories</Text>

      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          marginLeft: 10,
          padding: 10,
        }}
        data={DATA}
        numColumns={2}
        renderItem={({item}) => {
          return (
            <View style={styles.top_Button}>
              <TouchableOpacity onPress={() => navigation.navigate('Tabs')}>
                <Image source={{uri: item.image}} style={styles.image} />
                <Text style={styles.text}>{item.title}</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
};

export default Categories;
