import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
    height: '100%',
  },
  bottom_Container: {
    marginLeft: 20,
    marginRight: 20,
    width: '90%',
    height: '100%',
    backgroundColor: COLORS.Dark_White,
  },
  images: {
    alignSelf: 'center',
    width: 100,
    height: 100,
    borderRadius: 20,
    marginTop: 40,
  },
  camera_Card: {
    backgroundColor: COLORS.graycolor,
    marginLeft: 90,
    marginTop: -30,
    height: 45,
    width: 45,
    borderRadius: 15,
    alignSelf: 'center',
  },
  camera: {
    fontSize: 25,
    color: COLORS.Dark_White,
    alignSelf: 'center',
    alignContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  heading: {
    fontFamily: 'Poppins_Bold',
    color: COLORS.black,
    fontSize: 18,
  },
  bottom_Card_Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 70,
    marginTop: 5,
  },
  bottom_Card_Person_Icon: {
    color: COLORS.black,
    fontSize: 25,
    marginTop: 10,
    alignSelf: 'center',
  },
  bottom_Card_person: {
    height: 50,
    width: 50,
    marginLeft: 10,
    borderRadius: 15,
    opacity: 0.8,
    alignContent: 'center',
    marginTop: 10,
  },
  bottom_Card_Text1: {
    fontFamily: 'Poppins-Bold',
    fontSize: 14,
    alignSelf: 'center',
    marginLeft: 5,
    marginTop: 20,
    color: COLORS.black,
  },
  bottom_Card_Icon: {
    fontSize: 25,
    alignSelf: 'center',
    justifyContent: 'flex-end',
    color: COLORS.black,
    marginRight: 10,
  },
  bottom_Context_Container: {
    marginLeft: 20,
    marginRight: 20,
    marginTop: 10,
  },
  bottom_Card_Text: {},
});
export {styles};
