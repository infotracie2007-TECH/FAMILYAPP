import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class OtpVerifyScreen extends StatefulWidget {
  final String phone;
  const OtpVerifyScreen({super.key, required this.phone});

  @override
  State<OtpVerifyScreen> createState() => _OtpVerifyScreenState();
}

class _OtpVerifyScreenState extends State<OtpVerifyScreen> {
  final TextEditingController _codeController = TextEditingController();
  bool _verifying = false;

  Future<void> _verify() async {
    final code = _codeController.text.trim();
    if (code.isEmpty) return;
    setState(() => _verifying = true);
    try {
      final uri = Uri.parse('http://10.0.2.2:3000/auth/verify-otp');
      final res = await http.post(uri, headers: {'Content-Type': 'application/json'}, body: jsonEncode({ 'phone': widget.phone, 'code': code }));
      final data = jsonDecode(res.body);
      if (res.statusCode == 200 && data['verified'] == true) {
        final token = data['token'] as String?;
        if (token != null && token.isNotEmpty) {
          final prefs = await SharedPreferences.getInstance();
          await prefs.setString('jwt', token);
        }
        Navigator.pushReplacementNamed(context, '/dashboard');
      } else {
        final reason = data['reason'] ?? 'Invalid or expired code';
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(reason.toString())));
      }
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Network error: $e')));
    } finally {
      setState(() => _verifying = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Verify OTP')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('Enter the OTP sent to ${widget.phone}'),
            const SizedBox(height: 12),
            TextField(controller: _codeController, keyboardType: TextInputType.number, decoration: const InputDecoration(border: OutlineInputBorder(), labelText: 'OTP')),
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(onPressed: _verifying ? null : _verify, child: _verifying ? const CircularProgressIndicator() : const Text('Verify')),
            )
          ],
        ),
      ),
    );
  }
}
