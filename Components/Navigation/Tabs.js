import Icon from 'react-native-vector-icons/Ionicons';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Main_Screen from '../src/Main/Main_Screen';
import MyCourse_Screen from '../src/MyCourses/MyCourse_Screen';
import SearchFile from '../src/Top_Search/Search_File';
import Profile from '../src/Profile_Screens/My_Profile_Screen/Profile';
const Tab = createBottomTabNavigator();
const Tabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="MainScreen"
      screenOptions={{
        tabBarAllowFontScaling: false,
        tabBarStyle: {position: 'relative'},
      }}>
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          tabBarLabel: 'Home',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Icon name="home-outline" color={color} size={size} />
          ),
        }}
        name="MainScreen"
        component={Main_Screen}
      />
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          tabBarLabel: 'MyCourses',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Icon name="analytics-outline" color={color} size={size} />
          ),
        }}
        name="MyCourses"
        component={MyCourse_Screen}
      />
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          tabBarLabel: 'profile',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Icon name="person-outline" color={color} size={size} />
          ),
        }}
        name="Profile"
        component={Profile}
      />
    </Tab.Navigator>
  );
};
export default Tabs;
