export class MatchingAgent {
  async rank(providers, intentData) {
    // Ranking algorithm: 40% distance, 30% rating, 30% experience
    const rankedProviders = providers.map(provider => {
      const distanceScore = this.calculateDistanceScore(provider.distance);
      const ratingScore = (provider.rating / 5.0);
      const experienceScore = Math.min(provider.completedJobs / 200, 1.0);
      
      const totalScore = (
        distanceScore * 0.4 +
        ratingScore * 0.3 +
        experienceScore * 0.3
      );

      return {
        ...provider,
        scores: {
          distance: distanceScore,
          rating: ratingScore,
          experience: experienceScore,
          total: totalScore
        }
      };
    });

    // Sort by total score
    rankedProviders.sort((a, b) => b.scores.total - a.scores.total);

    const selectedProvider = rankedProviders[0];
    const reasoning = this.generateReasoning(selectedProvider, rankedProviders);

    return {
      topProviders: rankedProviders.slice(0, 3),
      selectedProvider,
      reasoning,
      rankingCriteria: {
        distance: '40%',
        rating: '30%',
        experience: '30%'
      }
    };
  }

  calculateDistanceScore(distanceKm) {
    // Inverse scoring: closer = higher score
    if (distanceKm <= 1) return 1.0;
    if (distanceKm <= 3) return 0.8;
    if (distanceKm <= 5) return 0.6;
    if (distanceKm <= 10) return 0.4;
    return 0.2;
  }

  generateReasoning(selected, allProviders) {
    const reasons = [];
    
    if (selected.distance <= 2) {
      reasons.push(`Closest provider at ${selected.distance.toFixed(1)} km`);
    }
    
    if (selected.rating >= 4.5) {
      reasons.push(`High rating of ${selected.rating}/5.0`);
    }
    
    if (selected.completedJobs > 150) {
      reasons.push(`Experienced with ${selected.completedJobs} completed jobs`);
    }

    return reasons.join('. ');
  }
}
