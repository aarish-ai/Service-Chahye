import 'package:flutter/foundation.dart';
import 'package:service_orchestrator_app/services/api_service.dart';

class BookingProvider extends ChangeNotifier {
  final ApiService _apiService = ApiService();
  
  bool _isLoading = false;
  dynamic _bookingResponse;
  String? _error;

  bool get isLoading => _isLoading;
  dynamic get bookingResponse => _bookingResponse;
  String? get error => _error;

  Future<void> submitRequest(String userInput) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _bookingResponse = await _apiService.submitServiceRequest(userInput);
    } catch (e) {
      _error = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  void reset() {
    _bookingResponse = null;
    _error = null;
    notifyListeners();
  }
}
