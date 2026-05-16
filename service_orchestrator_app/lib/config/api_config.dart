class ApiConfig {
  // Change this to your backend URL
  static const String baseUrl = 'http://localhost:3000/api';
  
  static const String bookingEndpoint = '$baseUrl/booking/request';
  static const String traceEndpoint = '$baseUrl/booking/trace';
}
