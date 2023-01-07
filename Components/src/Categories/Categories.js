import React, {useState} from 'react';
import {styles} from '../Categories/styles';
import {View, TextInput, TouchableOpacity, Image} from 'react-native';
import Text from '../../Custom/CustomText';
import {FlatList} from 'react-native-gesture-handler';
const Categories = ({navigation}) => {
  const DATA = [
    {
      title: 'Web Design',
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
  return (
    <View style={styles.mainContainer}>
      <Text style={styles.first_Heading}>Choose Categories</Text>

      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          marginLeft: 10,
          padding: 10,
        }}
        style={styles.bottomContainer}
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
