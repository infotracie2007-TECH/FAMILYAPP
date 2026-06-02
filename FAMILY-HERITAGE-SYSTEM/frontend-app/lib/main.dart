import 'package:flutter/material.dart';
import 'screens/auth/login_screen.dart';
import 'screens/auth/otp_verify_screen.dart';
import 'screens/splash/splash_screen.dart';
import 'screens/dashboard/dashboard_screen.dart';
import 'screens/family_tree/tree_screen.dart';
import 'screens/messaging/chat_screen.dart';
import 'screens/gallery/gallery_screen.dart';
import 'screens/maps/family_map_screen.dart';
import 'theme/dark_theme.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Family Heritage',
      theme: AppDarkTheme.lightAdaptive(),
      darkTheme: AppDarkTheme.dark(),
      themeMode: ThemeMode.dark,
      initialRoute: '/splash',
      routes: {
        '/splash': (_) => const SplashScreen(),
        '/login': (_) => const LoginScreen(),
        '/otp-verify': (context) {
          final phone = ModalRoute.of(context)!.settings.arguments as String? ?? '';
          return OtpVerifyScreen(phone: phone);
        },
        '/dashboard': (_) => const DashboardScreen(),
        '/tree': (_) => const TreeScreen(),
        '/chat': (_) => const ChatScreen(),
        '/gallery': (_) => const GalleryScreen(),
        '/map': (_) => const FamilyMapScreen(),
      },
    );
  }
}
