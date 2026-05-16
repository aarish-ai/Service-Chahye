class BookingResponse {
  final String workflowId;
  final bool success;
  final IntentData intent;
  final List<Provider> providers;
  final Provider selectedProvider;
  final BookingDetails booking;
  final List<dynamic> trace;

  BookingResponse({
    required this.workflowId,
    required this.success,
    required this.intent,
    required this.providers,
    required this.selectedProvider,
    required this.booking,
    required this.trace,
  });

  factory BookingResponse.fromJson(Map<String, dynamic> json) {
    return BookingResponse(
      workflowId: json['workflowId'],
      success: json['success'],
      intent: IntentData.fromJson(json['intent']),
      providers: (json['providers'] as List)
          .map((p) => Provider.fromJson(p))
          .toList(),
      selectedProvider: Provider.fromJson(json['selectedProvider']),
      booking: BookingDetails.fromJson(json['booking']['booking']),
      trace: json['trace'],
    );
  }
}

class IntentData {
  final String serviceType;
  final String location;
  final String timePreference;
  final String rawInput;

  IntentData({
    required this.serviceType,
    required this.location,
    required this.timePreference,
    required this.rawInput,
  });

  factory IntentData.fromJson(Map<String, dynamic> json) {
    return IntentData(
      serviceType: json['serviceType'],
      location: json['location'],
      timePreference: json['timePreference'],
      rawInput: json['rawInput'],
    );
  }
}

class Provider {
  final String id;
  final String name;
  final double rating;
  final int completedJobs;
  final double distance;
  final String phone;

  Provider({
    required this.id,
    required this.name,
    required this.rating,
    required this.completedJobs,
    required this.distance,
    required this.phone,
  });

  factory Provider.fromJson(Map<String, dynamic> json) {
    return Provider(
      id: json['id'],
      name: json['name'],
      rating: json['rating'].toDouble(),
      completedJobs: json['completedJobs'],
      distance: json['distance'].toDouble(),
      phone: json['phone'],
    );
  }
}

class BookingDetails {
  final String bookingId;
  final String providerName;
  final String serviceType;
  final String scheduledTime;
  final String slotLabel;

  BookingDetails({
    required this.bookingId,
    required this.providerName,
    required this.serviceType,
    required this.scheduledTime,
    required this.slotLabel,
  });

  factory BookingDetails.fromJson(Map<String, dynamic> json) {
    return BookingDetails(
      bookingId: json['bookingId'],
      providerName: json['providerName'],
      serviceType: json['serviceType'],
      scheduledTime: json['scheduledTime'],
      slotLabel: json['slotLabel'],
    );
  }
}
