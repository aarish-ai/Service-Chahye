import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:service_orchestrator_app/config/api_config.dart';
import 'package:service_orchestrator_app/models/booking.dart';

class ApiService {
  Future<BookingResponse> submitServiceRequest(String userInput) async {
    try {
      final response = await http.post(
        Uri.parse(ApiConfig.bookingEndpoint),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'userInput': userInput}),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return BookingResponse.fromJson(data);
      } else {
        throw Exception('Failed to process request: ${response.statusCode}');
      }
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }
}
