import React from 'react';
import Welcome from '../src/Welcome_Screen/Welcome';
import SignIn from '../src/SignIn_Screen/SignIn';
import SignUp from '../src/SignUp_Screen/SignUp';
import Forgot_Password from '../src/Forget_Pass/Forgot_Password';
import Varification from '../src/OTP_Varification/Varification_Screen';
import SetNewPassword from '../src/SetPassword_Screen/Set_Password';
import Categories from '../src/Categories/Categories';
import Courses from '../src/Courses/Courses';
import Search_File from '../src/Top_Search/Search_File';
import VideoPlayer from '../src/Video_Player/Video_Player';
import Popularity from '../src/Popularity/popularity';
import Tabs from '../Navigation/Tabs';
import Splash_Screen from '../src/Splash_Screen/Splash';
import FilterScreen from '../src/Filter_Screen/Filter';
import Successfully_Screen from '../src/Successfully_Screen/Successfully';
import Notification_Screen from '../src/Notification_Screen/Notification';
import MyCourse_Screen from '../src/MyCourses/MyCourse_Screen';
import MyCourses2 from '../src/MyCourses_Screen2/MyCourses2';
import BuyCourse from '../src/MyCourseVideo/BuyCourse';
import FilesVideo from '../src/MyCourseVideo/FilesScreen/VideoFiles';
import VideoChat from '../src/MyCourseVideo/VideoChatScreen/VideoChat';
import Feedback from '../src/FeedBack_Screen/Feedback';
import offer from '../src/Offer_Screen/Offer';
import Edit_Profile from '../src/Profile_Screens/Edit_Profile_Screen/Edit_Profile';
import Transaction_Screen from '../src/Transaction_History/Transaction_Screen';
import Tracking_Course from '../src/Course_Tracking/Tracking_Screen';
import Certificate_Screen from '../src/Certificate/Certificate_Screen';
import Help_Screen from '../src/Help/Help_screen';
import Chat from '../src/ChatScreen/Chat';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {COLORS} from '../Constants/Colors';
import Checkout from '../src/Checkout_Screen/Checkout';

const TopNavigation = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.Dark_Blue,
          headerShown: false,
        },
      }}>
      <Stack.Screen
        name="Splash"
        component={Splash_Screen}
        options={{
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="FirstPage"
        component={Welcome}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Sign in your Account"
        component={SignIn}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Forgot Password"
        component={Forgot_Password}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Varification_Screen"
        component={Varification}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Set_Password"
        component={SetNewPassword}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Sign_up"
        component={SignUp}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Categories"
        component={Categories}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Tabs"
        component={Tabs}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Search_File"
        component={Search_File}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Courses"
        component={Courses}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="videoplayer"
        component={VideoPlayer}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="popularity"
        component={Popularity}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Filter"
        component={FilterScreen}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Notification"
        component={Notification_Screen}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="checkout"
        component={Checkout}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Confirmation"
        component={Successfully_Screen}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="MyCourses"
        component={MyCourse_Screen}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="MyCourses2"
        component={MyCourses2}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="BuyCourse"
        component={BuyCourse}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Video_File"
        component={FilesVideo}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="VideoChat"
        component={VideoChat}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Feedback"
        component={Feedback}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="offer"
        component={offer}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Edit_Profile"
        component={Edit_Profile}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Transaction History"
        component={Transaction_Screen}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Tracking Course"
        component={Tracking_Course}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Certification"
        component={Certificate_Screen}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="How can we help you"
        component={Help_Screen}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Chat"
        component={Chat}
        options={({route}) => ({
          headerTitleAlign: 'center',
          title: route.params.username,
          headerBackTitleVisible: false,
          headerTintColor: COLORS.Dark_White,
        })}
      />
    </Stack.Navigator>
  );
};
export default TopNavigation;
