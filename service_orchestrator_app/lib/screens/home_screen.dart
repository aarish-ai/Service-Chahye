import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:service_orchestrator_app/providers/booking_provider.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({Key? key}) : super(key: key);

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final TextEditingController _inputController = TextEditingController();
  String _selectedLanguage = 'English';

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Service Orchestrator'),
        actions: [
          DropdownButton<String>(
            value: _selectedLanguage,
            dropdownColor: Colors.teal,
            style: const TextStyle(color: Colors.white),
            items: ['English', 'اردو', 'Roman Urdu']
                .map((lang) => DropdownMenuItem(
                      value: lang,
                      child: Text(lang),
                    ))
                .toList(),
            onChanged: (value) {
              setState(() {
                _selectedLanguage = value!;
              });
            },
          ),
          const SizedBox(width: 16),
        ],
      ),
      body: Consumer<BookingProvider>(
        builder: (context, provider, child) {
          if (provider.isLoading) {
            return const Center(child: CircularProgressIndicator());
          }

          if (provider.bookingResponse != null) {
            return _buildResultScreen(provider.bookingResponse!);
          }

          return _buildInputScreen(provider);
        },
      ),
    );
  }

  Widget _buildInputScreen(BookingProvider provider) {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const Text(
            'What service do you need?',
            style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 8),
          Text(
            'Tell us in your own words (Urdu, Roman Urdu, or English)',
            style: TextStyle(color: Colors.grey[600]),
          ),
          const SizedBox(height: 24),
          TextField(
            controller: _inputController,
            maxLines: 4,
            decoration: InputDecoration(
              hintText: _selectedLanguage == 'اردو'
                  ? 'مجھے کل صبح جی-13 میں اے سی ٹیکنیشن چاہیے'
                  : 'e.g., Mujhe kal subah G-13 mein AC technician chahiye',
              border: const OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 16),
          ElevatedButton(
            onPressed: () {
              if (_inputController.text.isNotEmpty) {
                provider.submitRequest(_inputController.text);
              }
            },
            style: ElevatedButton.styleFrom(
              padding: const EdgeInsets.symmetric(vertical: 16),
            ),
            child: const Text('Find Service Provider'),
          ),
          const SizedBox(height: 24),
          _buildExampleCards(),
        ],
      ),
    );
  }

  Widget _buildExampleCards() {
    final examples = [
      'Mujhe kal subah G-13 mein AC technician chahiye',
      'I need a plumber in F-7 today',
      'مجھے آج شام الیکٹریشن چاہیے',
    ];

    return Expanded(
      child: ListView.builder(
        itemCount: examples.length,
        itemBuilder: (context, index) {
          return Card(
            child: ListTile(
              leading: const Icon(Icons.lightbulb_outline),
              title: Text(examples[index]),
              onTap: () {
                _inputController.text = examples[index];
              },
            ),
          );
        },
      ),
    );
  }

  Widget _buildResultScreen(dynamic response) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Success header
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Colors.green[50],
              borderRadius: BorderRadius.circular(8),
            ),
            child: Row(
              children: const [
                Icon(Icons.check_circle, color: Colors.green, size: 32),
                SizedBox(width: 12),
                Text(
                  'Booking Confirmed!',
                  style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),

          // Booking details
          _buildDetailCard('Booking ID', response.booking.bookingId),
          _buildDetailCard('Service', response.booking.serviceType),
          _buildDetailCard('Provider', response.booking.providerName),
          _buildDetailCard('Time', response.booking.slotLabel),
          _buildDetailCard('Location', response.intent.location),

          const SizedBox(height: 24),

          // Provider info
          const Text(
            'Selected Provider',
            style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 12),
          Card(
            child: ListTile(
              leading: const CircleAvatar(
                child: Icon(Icons.person),
              ),
              title: Text(response.selectedProvider.name),
              subtitle: Text(
                '⭐ ${response.selectedProvider.rating} • ${response.selectedProvider.completedJobs} jobs • ${response.selectedProvider.distance.toStringAsFixed(1)} km away',
              ),
              trailing: IconButton(
                icon: const Icon(Icons.phone),
                onPressed: () {
                  // Call provider
                },
              ),
            ),
          ),

          const SizedBox(height: 24),

          // New booking button
          ElevatedButton(
            onPressed: () {
              Provider.of<BookingProvider>(context, listen: false).reset();
              _inputController.clear();
            },
            style: ElevatedButton.styleFrom(
              minimumSize: const Size(double.infinity, 48),
            ),
            child: const Text('Book Another Service'),
          ),
        ],
      ),
    );
  }

  Widget _buildDetailCard(String label, String value) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            width: 100,
            child: Text(
              label,
              style: TextStyle(color: Colors.grey[600]),
            ),
          ),
          Expanded(
            child: Text(
              value,
              style: const TextStyle(fontWeight: FontWeight.w500),
            ),
          ),
        ],
      ),
    );
  }
}
