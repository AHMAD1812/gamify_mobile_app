import React, {useState} from 'react';
import {styles} from '../Top_Search/styles';
import {Text, View, TouchableOpacity, Image, ScrollView} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import Tabs from '../../Navigation/Tabs';
const SearchFile = ({navigation}) => {
  return (
    <ScrollView>
      <View style={styles.mainContainer}>
        <View style={styles.searchbar}>
          <Searchbar placeholder="Search Topic/Courses" />
        </View>
        <Text style={styles.first_Heading}>Top Search</Text>
        <View style={styles.three_Text}>
          <TouchableOpacity style={styles.btns}>
            <Text style={{fontSize: 18}}> Sketch</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btns}>
            <Text style={{fontSize: 18}}> Modeling</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btns}>
            <Text style={{fontSize: 18}}> UI/UX</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.first_Heading}>Categories</Text>

        <View style={styles.row}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Courses')}
            style={styles.button}>
            <Image
              source={{
                uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
              }}
              style={styles.image}
            />
            <Text style={styles.text}>Web Design</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Image
              source={{
                uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
              }}
              style={styles.image}
            />
            <Text style={styles.text}>Illustration</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.button}>
            <Image
              source={{
                uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
              }}
              style={styles.image}
            />
            <Text style={styles.text}>UI UX Design</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Image
              source={{
                uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
              }}
              style={styles.image}
            />
            <Text style={styles.text}>Graphics Design</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.button}>
            <Image
              source={{
                uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
              }}
              style={styles.image}
            />
            <Text style={styles.text}>Marketing</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Image
              source={{
                uri: 'https://thumbs.dreamstime.com/b/password-reset-icon-apps-vector-eps-file-easy-to-edit-password-reset-icon-apps-vector-244006775.jpg',
              }}
              style={styles.image}
            />
            <Text style={styles.text}>Article Writing</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default SearchFile;
