import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final TextEditingController _phoneController = TextEditingController();
  bool _sending = false;

  Future<void> _sendOtp() async {
    final phone = _phoneController.text.trim();
    if (phone.isEmpty) return;
    setState(() => _sending = true);
    try {
      final uri = Uri.parse('http://10.0.2.2:3000/auth/send-otp');
      // If running on web or device change host accordingly
      final res = await http.post(uri, headers: {'Content-Type': 'application/json'}, body: jsonEncode({ 'phone': phone }));
      if (res.statusCode == 200) {
        Navigator.pushReplacementNamed(context, '/otp-verify', arguments: phone);
      } else {
        final data = res.body.isNotEmpty ? jsonDecode(res.body) : null;
        final msg = data != null && data['error'] != null ? data['error'] : 'Failed to send OTP';
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(msg.toString())));
      }
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Network error: $e')));
    } finally {
      setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Login — OTP')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            TextField(
              controller: _phoneController,
              keyboardType: TextInputType.phone,
              decoration: const InputDecoration(
                labelText: 'Phone number',
                prefixText: '+',
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: _sending ? null : _sendOtp,
                child: _sending ? const CircularProgressIndicator() : const Text('Send OTP'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
