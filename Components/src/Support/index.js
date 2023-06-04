import React, {useCallback, useState, useRef} from 'react';
import {View, TouchableOpacity, ActivityIndicator} from 'react-native';
import Text from '../../Custom/CustomText';
import Modal from 'react-native-modal';
import TextInput from '../../Custom/CustomTextInput';
import Button from '../../Custom/CustomButton';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Snackbar from 'react-native-snackbar';
import {usePostMutation} from '../../Services';
import * as yup from 'yup';
import {Formik} from 'formik';

import {useSelector} from 'react-redux';

import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const SupportValidation = yup.object().shape({
  title: yup.string().required('Please Enter Title'),
  description: yup.string().required('Please Enter Description'),
});

const Support = ({navigation}) => {
  const Token = useSelector(state => state.reducer.token);
  const [getSupportApi, responseInfo] = usePostMutation();
  const styles = useThemeAwareObject(createStyle);
  const formikRef = useRef('');
  const [SupportModal, setSupportModal] = useState(false);
  const handleSupportModal = () => setSupportModal(!SupportModal);

  const getSupport = async values => {
    let url = 'add_support';
    let method = 'POST';
    let token = Token;
    let body = {title: values.title, description: values.description};
    try {
      let temp = await getSupportApi({url, method, token, body}).unwrap();
      if (temp.status == 200) {
        setSupportModal(true);
      } else {
        Snackbar.show({
          text: temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  return (
    <Formik
      innerRef={formikRef}
      initialValues={{
        title: '',
        description: '',
      }}
      // validateOnMount={true}
      validationSchema={SupportValidation}
      onSubmit={values => getSupport(values)}>
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        touched,
        errors,
        isValid,
      }) => (
        <View style={styles.mainContainer}>
          <View style={{flex: 1}}>
            <View style={styles.topContainer}>
              <View style={styles.iconView}>
                <TouchableOpacity onPress={() => navigation.pop()}>
                  <Ionicons name="ios-chevron-back" style={styles.backIcon} />
                </TouchableOpacity>
                <Text style={styles.heading}>Support</Text>
              </View>
            </View>
            {responseInfo?.isLoading ? (
              <ActivityIndicator
                color={styles.indicatorColor}
                style={styles.indicatorStyle}
                size="large"
              />
            ) : (
              <>
                <Text style={styles.txt}>Ttile</Text>
                <TextInput
                textContainer={styles.textContainer}
                  style={styles.input}
                  onChangeText={handleChange('title')}
                  onBlur={handleBlur('title')}
                  value={values.title}
                  underlineColorAndroid="transparent"
                />
                {errors.title && touched.title && (
                  <Text style={styles.errors}>{errors.title}</Text>
                )}
                <Text style={styles.txt}>Description</Text>
                <TextInput
                  style={styles.input}
                  multiline={true}
                textContainer={styles.textContainer}

                  onChangeText={handleChange('description')}
                  onBlur={handleBlur('description')}
                  value={values.description}
                  underlineColorAndroid="transparent"
                />
                {errors.description && touched.description && (
                  <Text style={styles.errors}>{errors.description}</Text>
                )}
              </>
            )}
          </View>
          <Modal
            onBackButtonPress={handleSupportModal}
            isVisible={SupportModal}>
            <View style={styles.modal}>
              <View style={styles.insideModalView}>
                <Text style={[styles.modalTextheading, {color: '#03C988'}]}>
                  Success
                </Text>
                <Text style={styles.modalText}>
                  Your response is successfully taken !
                </Text>
              </View>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => {
                  setSupportModal(false),
                    (values.title = ''),
                    (values.description = '');
                }}>
                <Text style={styles.buttonTxt}>Ok</Text>
              </TouchableOpacity>
            </View>
          </Modal>
          <Button
            text={'Submit'}
            style={styles.submit}
            textStyle={styles.submitText}
            onPress={() => handleSubmit()}
          />
        </View>
      )}
    </Formik>
  );
};

export default Support;
