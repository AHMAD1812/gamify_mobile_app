import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    height: hp('100%'),
    flex: 1,
  },
  bottom_Container: {
    marginTop: hp(2),
    marginLeft: wp(4),
    marginRight: wp(4),
  },
  image: {
    marginTop: wp(8),
    height: hp(25),
    width: wp('90%'),
    borderRadius: wp(10),
    alignSelf: 'center',
  },
  headingView: {
    alignSelf: 'center',
    width: wp('90%'),
  },
  firstHeading: {
    fontSize: wp(6),
    fontFamily: 'Poppins-Medium',
    marginTop: wp(3),
    color: COLORS.black,
    width: wp('85%'),
  },
  courseTime: {
    color: COLORS.Orangecolor,
    fontSize: wp(4),
    marginLeft: wp(2),
  },
  containerCourseTime: {
    flexDirection: 'row',
    width: wp('85%'),
  },

  container_LFC: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    marginTop: hp(2),
    marginLeft: wp(4),
    marginRight: wp(4),
  },
  container_Icons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icons: {
    color: COLORS.Dark_Blue,
    fontSize: wp(9),
  },
  container_Text: {
    fontSize: wp(5),
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Medium',
  },
  card_ScrollView: {
    alignSelf: 'center',
    width: wp('90%'),
    marginTop: wp(0.5),
  },

  bottom_Button: {
    width: wp('90%'),
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bottom_Button1: {
    width: wp('40%'),
    justifyContent: 'center',
    padding: 5,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
    backgroundColor: COLORS.Dark_White,
  },
  button_text1: {
    textAlign: 'center',
    padding: wp(2),
    fontSize: wp(5),
    fontFamily: 'Poppins-Medium',
    color: COLORS.Dark_Blue,
  },
  bottom_Button2: {
    width: wp('40%'),
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    padding: 5,
    borderWidth: 1,
    backgroundColor: COLORS.Dark_Blue,
  },

  button_text2: {
    textAlign: 'center',
    padding: wp(2),
    fontSize: wp(5),
    fontFamily: 'Poppins-Medium',
    color: COLORS.Dark_White,
  },
  descriptionText: {
    color: COLORS.black,
    fontSize: wp(4),
    fontFamily: 'Poppins-Regular',
  },

  modal: {
    backgroundColor: COLORS.white,
    height: hp(30),
    borderRadius: 20,
    width: wp(80),
    alignSelf: 'center',
  },

  block: {
    height: hp(6),
    width: wp('40%'),
    backgroundColor: COLORS.Dark_Blue,
    borderRadius: 20,
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: wp(2),
  },
  modalTextheading: {
    color: COLORS.Dark_Blue,
    fontSize: wp(6),
    padding: 10,
    textAlign: 'center',
    fontFamily: 'Poppins-Bold',
  },
  modalText: {
    color: COLORS.black,
    fontSize: wp(4.5),
    textAlign: 'center',
    fontFamily: 'Poppins-Medium',
  },
  buttonTxt: {
    fontSize: wp(6),
    color: COLORS.Dark_White,
    textAlign: 'center',
    fontFamily: 'Poppins-Medium',
  },
  FlatList: {
    marginBottom: wp(3),
  },
  text: {
    flex: 1,
  },
  modalImage: {
    height: wp(20),
    width: wp(20),
    alignSelf: 'center',
  },
});
export {styles};
