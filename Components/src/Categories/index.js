import React, {useEffect, useState} from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import Snackbar from 'react-native-snackbar';
import {useDispatch} from 'react-redux';
import {baseUrl} from '../../Constants';
import Text from '../../Custom/CustomText';
import Button from '../../Custom/CustomButton';
import {usePostMutation} from '../../Services';
import {setToken, setUser} from '../../Store/Reducer';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const Categories = ({navigation, route}) => {
  const styles = useThemeAwareObject(createStyle);
  const [data, setData] = useState();
  const dispatch = useDispatch();
  const [categoryId, setCategoryId] = useState();
  const [getcategories, responseInfo] = usePostMutation();
  const [selectId, Idresponse] = usePostMutation();
  const [selectedCategory, setSelectedCategory] = useState([]);
  // const [arr, setSelectedCategory] = useState([]);

  // console.log('Arr', categoryId);
  console.log('Selected Categories', selectedCategory);

  const handleCategories = async () => {
    let url = 'get_categories';
    let method = 'GET';
    let token = route.params.token;
    try {
      let Temp = await getcategories({url, method, token}).unwrap();
      if (Temp.status == 200) {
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
    let form = new FormData();
    for (var i = 0; i < selectedCategory.length; i++) {
      form.append(`categories[${i}]`, selectedCategory[i]);
    }
    try {
      let Temp = await selectId({url, method, body: form, token}).unwrap();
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

      <Text style={styles.categoriesText}>
        Maximum 5 Categories can be selected
      </Text>

      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          marginLeft: 10,
          padding: 10,
        }}
        data={data}
        numColumns={2}
        renderItem={({item, index}) => {
          return (
            <View
              style={[
                styles.topButton,
                {
                  borderColor: selectedCategory.includes(item.id)
                    ? styles.bacopacity
                    : styles.topButton.borderColor,
                },
              ]}>
              <TouchableOpacity
                onPress={() => {
                  // setSelectedCategory([item.id]);
                  setCategoryId(item.id);
                  if (selectedCategory.includes(item.id)) {
                    let temp = selectedCategory.filter((num, index) => {
                      return num !== item.id;
                    });
                    setSelectedCategory(temp);
                    // setSelectedCategory(arr.splice(item.id, 1));
                  } else {
                    if (selectedCategory.length == 5) {
                      Snackbar.show({
                        text: 'Maximum Categories Selected',
                        textColor: styles.snackbarText,
                        backgroundColor: styles.snackbarColor,
                        duration: Snackbar.LENGTH_SHORT,
                      });
                    } else {
                      setSelectedCategory([...selectedCategory, item.id]);
                      console.log('selectedCategorry', selectedCategory);
                      console.log('push');
                    }
                  }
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
      <Button
        textStyle={styles.btnText}
        style={styles.footerBtn}
        text={'Next'}
        loading={Idresponse?.isLoading}
        onPress={() => handleCategoryId()}
      />
    </View>
  );
};

export default Categories;
