import {StyleSheet, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
    height: hp('100%'),
    width: wp('100%'),
  },
  Main_Card: {
    width: '100%',
    height: hp(30),
  },
  videoP: {
    height: hp(34),
  },
  bottom_Container: {
    width: wp('100%'),
    borderTopEndRadius: 40,
    borderTopStartRadius: 40,
    backgroundColor: COLORS.Dark_White,
  },
  info: {
    flexDirection: 'row',
    width: wp('85%'),
    marginTop: wp(2),
  },
  info_Person_Icon: {
    color: COLORS.Orangecolor,
    fontSize: wp(5),
  },
  info_Person_Name: {
    color: COLORS.black,
    marginLeft: wp(2),
    fontSize: wp(4),
    fontFamily: 'Poppins-Medium',
  },
  bottom_Context_Container: {
    marginLeft: wp(5),
    marginRight: wp(5),
    marginTop: wp(2),
  },
  firstHeading: {
    fontSize: wp(6),
    width: '100%',
    fontFamily: 'Poppins-Bold',
    color: COLORS.black,
  },
  courseTime: {
    color: COLORS.Orangecolor,
    fontSize: wp(4),
    marginLeft: wp(2),
  },
  containerCourseTime: {
    alignItems: 'center',
    flexDirection: 'row',
    width: wp('90%'),
  },
  containerLFC: {
    width: wp('90%'),
    flexDirection: 'row',
    marginTop: wp(5),
    justifyContent: 'space-between',
  },
  container_Icons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icons: {
    color: COLORS.Dark_Blue,
    fontSize: wp(8),
  },
  container_Text: {
    fontSize: wp(5),
    marginLeft: wp(2),
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Medium',
  },
  descriptionText: {
    color: COLORS.black,
    fontSize: wp(4),
    fontFamily: 'Poppins-Regular',
  },
  card_ScrollView: {
    alignSelf: 'center',
    width: wp('90%'),
    marginTop: wp(3),
  },
  cardClock: {
    color: COLORS.Orangecolor,
    fontSize: wp(5),
  },
  card: {
    width: '100%',
    marginTop: wp(3),
    borderRadius: 20,
    flexDirection: 'row',
  },
  card_Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('90%'),
    height: wp(20),
    backgroundColor: COLORS.white_white,
    borderRadius: 20,
  },
  card_Image: {
    justifyContent: 'center',
    height: wp(18),
    width: wp(18),
    marginLeft: wp(2),
    borderRadius: 20,
    alignSelf: 'center',
    backgroundColor: COLORS.shadow_Red,
  },
  index_Number: {
    height: hp(6),
    width: wp(10),
    alignSelf: 'center',
  },
  card_Text: {
    width: wp('57%'),
    marginLeft: wp(2),
    justifyContent: 'center',
  },
  card_heading: {
    color: COLORS.black,
    fontSize: wp(4.5),
    fontFamily: 'Poppins-Bold',
  },

  card_Course_Mins: {
    color: COLORS.black,
    fontSize: wp(3.5),
  },
  card_PlayBtn: {
    color: COLORS.black,
    fontSize: wp(7),
    marginRight: wp(3),
    alignSelf: 'center',
  },
  bottomButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('90%'),
    alignSelf: 'center',
  },
  bottomButton1: {
    width: wp('40%'),
    justifyContent: 'center',
    padding: 5,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
  },
  bottomButton2: {
    width: wp('40%'),
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    padding: 5,
    borderWidth: 1,
  },
  buttontext1: {
    textAlign: 'center',
    padding: wp(2),
    fontSize: wp(5),
    fontFamily: 'Poppins-Medium',
  },
  buttontext2: {
    textAlign: 'center',
    padding: wp(2),
    fontSize: wp(5),
    fontFamily: 'Poppins-Medium',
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
    textAlign: 'center',
    fontFamily: 'Poppins-Bold',
  },
  modalText: {
    color: COLORS.Dark_Blue,
    fontSize: wp(6),
    textAlign: 'center',
    marginTop: wp(2),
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
