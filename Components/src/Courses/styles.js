import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
  },
  bottom_Container: {
    marginTop: hp(2),
    marginLeft: wp(3),
    justifyContent: 'center',
    marginRight: 20,
  },
  image: {
    marginTop: 30,
    height: 200,
    width: 340,
    borderRadius: 50,
  },
  firstHeading: {
    fontSize: 25,
    fontFamily: 'Poppins-Bold',
    marginTop: 25,
    color: COLORS.black,
  },
  courseTime: {
    color: COLORS.Orangecolor,
    fontSize: 15,
    marginLeft: 10,
  },
  containerCourseTime: {
    flexDirection: 'row',
  },
  secondHeading: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    marginTop: 15,
    color: COLORS.black,
  },
  courseText: {
    width: '85%',
    fontSize: 15,
    color: COLORS.black,
  },
  container_LFC: {
    width: wp('88%'),
    flexDirection: 'row',
    marginTop: hp(2),
    justifyContent: 'space-between',
  },
  container_Icons: {
    flexDirection: 'row',
  },
  icons: {
    color: COLORS.Dark_Blue,
    fontSize: 30,
  },
  container_Text: {
    fontSize: 18,
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Regular',
  },
  card_ScrollView: {
    marginTop: hp(1),
    marginBottom: hp(1),
    width: wp('87%'),
    // marginLeft: wp(),
    position: 'relative',
  },
  card: {
    width: '100%',
    height: 80,
    marginTop: 15,
    borderRadius: 20,
  },
  card_Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    height: 80,
    marginBottom: 10,
    backgroundColor: COLORS.shadow_Blue,
    borderRadius: 20,
  },
  index_Number: {
    color: COLORS.black,
    fontSize: 25,
    padding: 10,
    alignSelf: 'center',
  },
  card_Text: {
    height: 50,
  },
  card_heading: {
    color: COLORS.black,
    fontSize: 18,
    padding: 10,
  },
  card_Clock: {
    marginLeft: 5,
    alignSelf: 'center',
    color: COLORS.Orangecolor,
    fontSize: 20,
  },
  card_Course_Mins: {
    color: COLORS.Orangecolor,
    alignSelf: 'center',
    fontSize: 15,
    marginLeft: 5,
  },
  card_PlayBtn: {
    color: COLORS.Dark_Blue,
    fontSize: 50,
    padding: 10,
  },
  bottom_Button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 60,
    marginLeft: 20,
    marginRight: 20,
    marginBottom: 5,
  },
  bottom_Button1: {
    width: 140,
    backgroundColor: COLORS.Dark_White,
    color: COLORS.Dark_Blue,
    alignContent: 'center',
    padding: 5,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    borderWidth: 2,
  },
  button_text1: {
    alignSelf: 'center',
    padding: 10,
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: COLORS.Dark_Blue,
  },
  bottom_Button2: {
    width: 180,
    borderRadius: 20,
    backgroundColor: COLORS.Dark_Blue,
    borderColor: COLORS.Dark_Blue,
    padding: 5,
    borderWidth: 2,
  },

  button_text2: {
    alignSelf: 'center',
    padding: 10,
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: COLORS.white_white,
  },
  descriptionText: {
    color: COLORS.black,
    fontSize: hp(2.3),
  },
});
export {styles};
