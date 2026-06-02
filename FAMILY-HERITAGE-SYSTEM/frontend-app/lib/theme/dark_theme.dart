import 'package:flutter/material.dart';

class AppDarkTheme {
  static ThemeData dark() {
    final base = ThemeData.dark();
    return base.copyWith(
      colorScheme: base.colorScheme.copyWith(
        primary: Colors.tealAccent.shade200,
        secondary: Colors.amberAccent.shade200,
        background: Colors.black,
      ),
      scaffoldBackgroundColor: const Color(0xFF0B0F12),
      appBarTheme: const AppBarTheme(backgroundColor: Color(0xFF081018)),
      elevatedButtonTheme: ElevatedButtonThemeData(style: ElevatedButton.styleFrom(backgroundColor: Colors.tealAccent.shade200, foregroundColor: Colors.black)),
    );
  }

  static ThemeData lightAdaptive() {
    return ThemeData(
      brightness: Brightness.light,
      colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal),
    );
  }
}
