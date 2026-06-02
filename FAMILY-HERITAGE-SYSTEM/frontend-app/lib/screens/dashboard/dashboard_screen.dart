import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  String? userPhone;
  int? userId;
  bool loading = true;

  @override
  void initState() {
    super.initState();
    _loadProfile();
  }

  Future<void> _loadProfile() async {
    setState(() => loading = true);
    try {
      final prefs = await SharedPreferences.getInstance();
      final token = prefs.getString('jwt');
      if (token == null) {
        setState(() => loading = false);
        return;
      }

      final uri = Uri.parse('http://10.0.2.2:3000/user/me');
      final res = await http.get(uri, headers: { 'Authorization': 'Bearer $token' });
      if (res.statusCode == 200) {
        final data = jsonDecode(res.body);
        final user = data['user'];
        setState(() {
          userPhone = user?['phone']?.toString();
          userId = user?['id'];
        });
      }
    } catch (e) {
      // ignore errors for now
    } finally {
      setState(() => loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Dashboard')),
      body: Center(child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          if (loading) const CircularProgressIndicator() else if (userPhone != null) Text('Signed in as $userPhone') else const Text('Not signed in'),
          const SizedBox(height: 12),
          ElevatedButton(onPressed: () => Navigator.pushNamed(context, '/tree'), child: const Text('Family Tree')),
          const SizedBox(height: 8),
          ElevatedButton(onPressed: () => Navigator.pushNamed(context, '/chat'), child: const Text('Messaging')),
          const SizedBox(height: 8),
          ElevatedButton(onPressed: () => Navigator.pushNamed(context, '/gallery'), child: const Text('Gallery')),
          const SizedBox(height: 8),
          ElevatedButton(onPressed: () => Navigator.pushNamed(context, '/map'), child: const Text('Family Map')),
        ],
      )),
    );
  }
}
