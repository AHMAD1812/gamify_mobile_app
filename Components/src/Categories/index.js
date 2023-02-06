import React, {useEffect, useState} from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import Text from '../../Custom/CustomText';
import Snackbar from 'react-native-snackbar';
import {usePostMutation} from '../../Services';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
import {baseUrl} from '../../Constants';
import {useDispatch} from 'react-redux';
import {getUser, setToken, setUser} from '../../Store/Reducer';
const Categories = ({navigation, route}) => {
  const styles = useThemeAwareObject(createStyle);
  const [data, setData] = useState();
  const dispatch = useDispatch();
  const [categoryId, setCategoryId] = useState();
  const [getcategories, responseInfo] = usePostMutation();
  const [selectId, Idresponse] = usePostMutation();
  const [selectedCategory, setSelectedCategory] = useState([]);
  // const formData = new FormData();
  const handleCategories = async () => {
    let url = 'get_categories';
    let method = 'GET';
    let token = route.params.token;
    try {
      let Temp = await getcategories({url, method, token}).unwrap();
      if (Temp.status == 200) {
        // console.log('Temp', Temp);
        setData(Temp.data);
      } else {
        Snackbar.show({
          text: Temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  const handleCategoryId = async () => {
    let url = 'add_categories';
    let method = 'POST';
    let token = route.params.token;
    // console.log('Id:::', id);
    let form = new FormData();
    for (var i = 0; i < selectedCategory.length; i++) {
      form.append(`categories[${i}]`, selectedCategory[i]);
    }
    console.log('Data', form);
    try {
      let Temp = await selectId({url, method, body: form, token}).unwrap();
      console.log('Temp', Temp);

      if (Temp.status == 200) {
        dispatch(setToken(token));
        dispatch(setUser(route.params.user));
      } else {
        Snackbar.show({
          text: Temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      console.log(e);
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  useEffect(() => {
    handleCategories();
  }, []);
  return (
    <View style={styles.mainContainer}>
      <Text style={styles.firstHeading}>Choose Categories</Text>

      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          marginLeft: 10,
          padding: 10,
        }}
        data={data}
        numColumns={2}
        renderItem={({item}) => {
          return (
            <View style={styles.topButton}>
              <TouchableOpacity
                onPress={() => {
                  setSelectedCategory([item.id]);
                  handleCategoryId(item.id);
                }}>
                <Image
                  source={{uri: baseUrl.base + item.image}}
                  style={styles.image}
                />
                <Text style={styles.text}>{item.name}</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
};

export default Categories;
