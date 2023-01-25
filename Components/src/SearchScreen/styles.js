import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.Dark_White,
  },
  searchbar: {
    marginLeft: 20,
    marginRight: 20,
    marginTop: 40,
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: COLORS.Dark_White,
    borderColor: COLORS.light_Blue,
  },
  first_Heading: {
    fontFamily: 'Poppins-Bold',
    fontSize: 25,
    marginTop: 30,
    marginLeft: 20,
    color: COLORS.black,
  },
  three_Text: {
    flexDirection: 'row',
  },
  btns: {
    borderRadius: 20,
    backgroundColor: COLORS.Light_White,
    marginLeft: 15,
    height: 40,
    width: 100,
    padding: 5,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    alignItems: 'center',
    alignSelf: 'center',
    height: 95,
    borderRadius: 20,
    marginVertical: 20,
    marginTop: 40,
  },
  button: {
    width: 160,
    fontFamily: 'Poppins-Regular',
    borderWidth: 2,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 25,
    height: 120,
    backgroundColor: COLORS.Dark_White,
    borderColor: COLORS.light_Blue,
  },
  image: {
    height: 70,
    width: 100,
    opacity: 0.6,
  },
  text: {
    color: COLORS.black,
    fontSize: 15,
  },
  footer: {
    marginTop: 20,
    height: 80,
    backgroundColor: COLORS.white_white,
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bottom_Card_Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footer_Icon_Home: {
    fontSize: 30,
    padding: 25,
    color: COLORS.light_Blue,
    marginLeft: 20,
  },
});
export {styles};
