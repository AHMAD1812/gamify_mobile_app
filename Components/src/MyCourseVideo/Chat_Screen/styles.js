import {maxLength} from 'deprecated-react-native-prop-types/DeprecatedTextInputPropTypes';
import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
  },
  Main_Card: {
    width: '100%',
    height: 270,
  },
  videoP: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    height: 290,
  },
  bottom_Container: {
    width: '100%',
    borderTopEndRadius: 40,
    backgroundColor: COLORS.Dark_White,
    borderTopStartRadius: 40,
  },
  info: {
    flexDirection: 'row',
    height: 30,
    width: '100%',
    marginLeft: 20,
    marginTop: 30,
  },
  info_Person_Icon: {
    color: COLORS.Orangecolor,
    fontSize: 20,
  },
  info_Person_Name: {
    color: COLORS.black,
    marginLeft: 10,
    fontSize: 15,
  },
  info_Person_Bookmark: {
    color: COLORS.Orangecolor,
    fontSize: 20,
    alignContent: 'flex-end',
    backgroundColor: COLORS.Dark_Blue,
  },
  bottom_Context_Container: {
    marginLeft: 20,
    marginRight: 20,
  },
  firstHeading: {
    fontSize: 25,
    width: '90%',
    fontFamily: 'Poppins-Bold',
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
    fontFamily: 'Poppins-Regular',
  },
  container_LFC: {
    flexDirection: 'row',
    marginTop: 15,
    justifyContent: 'space-between',
  },
  container_Icons: {
    flexDirection: 'row',
  },
  icons: {
    color: COLORS.Dark_Blue,
    fontSize: 30,
  },
  icon2: {
    color: COLORS.Dark_Blue,
    fontSize: 30,
    opacity: 0.4,
  },
  container_Text2: {
    fontSize: 18,
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Regular',
    opacity: 0.4,
  },
  container_Text: {
    fontSize: 18,
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Regular',
  },

  card_Clock: {
    marginLeft: 5,
    color: COLORS.Orangecolor,
    fontSize: 20,
  },
  bottom_View: {
    marginLeft: 20,
    flexDirection: 'row',
    marginTop: 20,
  },
  images: {
    borderRadius: 20,
    height: 70,
    width: 70,
  },
  Comment_View: {
    flexDirection: 'column',
    marginLeft: 10,
    width: '70%',
    marginRight: 20,
  },
  bottom_Heading: {
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
  },
  bottom_Text: {
    color: COLORS.black,
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
  },
  border_Line: {
    borderBottomColor: COLORS.black,
    borderBottomWidth: 1,
    marginLeft: 20,
    marginTop: 10,
    width: '90%',
    opacity: 0.2,
  },
  reaction: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
    marginTop: 10,
  },
  heart_Icon: {
    fontSize: 20,
    color: COLORS.Red,
    alignSelf: 'center',
  },
  like_txt: {
    color: COLORS.black,
    marginRight: 20,
    alignSelf: 'center',
    fontSize: 12,
    marginLeft: 5,
    fontFamily: 'Poppins-Regular',
  },
  comment_Icon: {
    fontSize: 20,
    marginLeft: 20,
    color: COLORS.black,
    alignSelf: 'center',
  },
  replies: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
    marginLeft: 20,
  },
  reply_like_txt: {
    color: COLORS.black,
    marginRight: 10,
    alignSelf: 'center',
    fontSize: 10,
    fontFamily: 'Poppins-Regular',
  },
  reply_comment_icon: {
    fontSize: 20,
    color: COLORS.black,
    alignSelf: 'center',
  },
  reply_comment_Time: {
    color: COLORS.black,
    alignSelf: 'center',
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
  },
  enter_Comment: {
    backgroundColor: COLORS.shadow_Blue,
    width: '80%',
    marginLeft: 20,
    borderTopRightRadius: 25,
    borderTopStartRadius: 25,
    borderWidth: 1,
    borderColor: COLORS.shadow_Blue,
    borderRadius: 25,
  },
  sendIcon: {
    color: COLORS.Dark_Blue,
    fontSize: 30,
    padding: 10,
    alignSelf: 'center',
  },
});
export {styles};
