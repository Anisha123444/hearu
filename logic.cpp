#include <emscripten/emscripten.h>
#include <cmath>
#include <cstdlib>

extern "C" {

    // Biorhythm: Calculates the cycle value based on days lived and cycle length.
    // Returns a value between -1.0 and 1.0.
    EMSCRIPTEN_KEEPALIVE
    double calculateBiorhythm(int daysLived, double cycleLength) {
        return std::sin((2.0 * M_PI * daysLived) / cycleLength);
    }

    // Compatibility: Extremely simple hashing algorithm to derive a score between 50 and 100 based on sign length/values
    EMSCRIPTEN_KEEPALIVE
    int calculateCompatibility(int sign1Hash, int sign2Hash) {
        int combined = sign1Hash + sign2Hash;
        int score = (combined * 13) % 51 + 50; // Returns 50-100
        return score;
    }

    // Numerology: Simple digit sum algorithm (e.g. 1990-01-01 -> 1+9+9+0+0+1+0+1 = 21 -> 2+1 = 3)
    EMSCRIPTEN_KEEPALIVE
    int calculateLifePath(int year, int month, int day) {
        int sum = 0;
        int dateSum = year * 10000 + month * 100 + day;
        while (dateSum > 0 || sum > 9) {
            if (dateSum == 0) {
                dateSum = sum;
                sum = 0;
            }
            sum += dateSum % 10;
            dateSum /= 10;
        }
        return sum; // returns 1-9
    }

    // Tarot Randomization: Return a random seed index for JS to use
    EMSCRIPTEN_KEEPALIVE
    int getRandomTarotSeed(int maxCards, int salt) {
        std::srand(salt);
        return std::rand() % maxCards;
    }

}
