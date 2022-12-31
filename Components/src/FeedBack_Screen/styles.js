import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    height: '100%',
    flex: 1,
  },
  bottom_Container: {
    width: '90%',
    height: '100%',
    backgroundColor: COLORS.Dark_White,
    marginLeft: 20,
  },
  firstHeading: {
    marginTop: 20,
    fontSize: 18,
    width: '90%',
    fontFamily: 'Poppins-Bold',
    color: COLORS.black,
  },

  courseText: {
    width: '85%',
    fontSize: 15,
    color: COLORS.black,
    fontFamily: 'Poppins-Regular',
  },

  star: {
    marginLeft: 5,
    fontSize: 30,
    marginTop: 20,
    opacity: 0.5,
    color: COLORS.black,
    borderColor: COLORS.black,
  },
  buttons_View: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: 10,
  },
  buttons: {
    borderRadius: 20,
    borderColor: COLORS.black,
    borderWidth: 1,
    opacity: 0.3,
    backgroundColor: COLORS.shadow_Blue,
    height: 60,
    width: 160,
  },
  buttons_txt: {
    color: COLORS.black,
    alignSelf: 'center',
    fontSize: 15,
    marginTop: 10,
    padding: 5,
  },
  feedback_Form: {
    height: 250,
    backgroundColor: COLORS.Dark_White,
    borderColor: COLORS.black,
    borderTopEndRadius: 40,
    borderTopStartRadius: 40,
    marginTop: 20,
    textAlignVertical: 'top',
    borderWidth: 1,
    opacity: 0.4,
    borderRadius: 40,
    justifyContent: 'flex-start',
  },
  send_Btn: {
    width: '90%',
    fontFamily: 'Poppins-Medium',
    height: 55,
    backgroundColor: COLORS.Dark_Blue,
    padding: 10,
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 2,
    bottom: 0,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    marginTop: 30,
  },
  btn_Txt: {
    fontSize: 20,
    color: COLORS.Dark_White,
    fontFamily: 'Poppins-Medium',
  },
});
export {styles};
