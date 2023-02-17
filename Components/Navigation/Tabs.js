import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MainScreen from '../src/MainScreen/index';
import VideoChat from '../src/VideoChat/index';
import MyCourseScreen from '../src/MyCourses';
import Profile from '../src/ProfileScreens/Profile/index';
const Tab = createBottomTabNavigator();
const Tabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="MainScreen"
      screenOptions={{
        tabBarHideOnKeyboard: true,
        tabBarAllowFontScaling: false,
      }}>
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          tabBarLabel: 'Home',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
        name="MainScreen"
        component={MainScreen}
      />
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          tabBarLabel: 'MyCourses',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Ionicons name="analytics-outline" color={color} size={size} />
          ),
        }}
        name="MyCourses"
        component={MyCourseScreen}
      />
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          title: 'Chat',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Ionicons name="chatbox-outline" color={color} size={size} />
          ),
        }}
        name="VideoChat"
        component={VideoChat}
      />
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          tabBarLabel: 'profile',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
        name="Profile"
        component={Profile}
      />
    </Tab.Navigator>
  );
};
export default Tabs;
