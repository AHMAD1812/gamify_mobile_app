import React, {useState} from 'react';
import {View, Image, TouchableOpacity, ScrollView} from 'react-native';
// import {styles} from './styles';
import Text from '../../Custom/CustomText';
import Button from '../../Custom/CustomButton';
import createStyle from './styles';
import {useThemeAwareObject} from '../../Theme';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import * as yup from 'yup';
import {Formik} from 'formik';
const loginValidationSchema = yup.object().shape({
  OTP: yup.string().min(5).required('Please enter Full OTP'),
});
const Varification = ({navigation}) => {
  const CELL_COUNT = 6;
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const styles = useThemeAwareObject(createStyle);
  return (
    <Formik
      initialValues={{
        OTP: '',
      }}
      validateOnMount={true}
      validationSchema={loginValidationSchema}
      onSubmit={values => console.log(values)}>
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        touched,
        errors,
        isValid,
        setFieldValue,
      }) => (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          style={styles.mainContainer}>
          <View style={styles.bottomContainer}>
            <Image
              style={styles.image}
              source={require('../../../assets/images/verification.png')}
            />
            <View>
              <Text style={styles.heading}>Varification</Text>
              <Text style={styles.para}>You will get OTP via Email</Text>
            </View>
            <CodeField
              ref={ref}
              {...props}
              // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
              value={value}
              onChangeText={value => {
                setValue(value);
                setFieldValue('OTP', value);
              }}
              onBlur={handleBlur('OTP')}
              cellCount={CELL_COUNT}
              rootStyle={styles.codeFieldRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={({index, symbol, isFocused}) => (
                <Text
                  key={index}
                  style={[styles.cell, isFocused && styles.focusCell]}
                  onLayout={getCellOnLayoutHandler(index)}>
                  {symbol || (isFocused ? <Cursor /> : null)}
                </Text>
              )}
            />
            {errors.OTP && touched.OTP && (
              <Text style={styles.errors}>{errors.OTP}</Text>
            )}
            <View style={styles.textView}>
              <Text style={styles.verification}>
                Did't Recieve the verification OTP?{' '}
              </Text>
              <TouchableOpacity>
                <Text style={styles.resendTxt}>Resend</Text>
              </TouchableOpacity>
            </View>

            <Button
              onPress={() => {
                isValid && navigation.navigate('SetPassword');
              }}
              textStyle={styles.verifyBtnText}
              text={'Verify'}
              style={styles.verifyButton}
            />
          </View>
        </ScrollView>
      )}
    </Formik>
  );
};

export default Varification;
