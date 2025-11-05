import { useState } from 'react';
import { ChevronLeft, ChevronRight, Shuffle, RotateCw, Sparkles, RefreshCw, Trash2 } from 'lucide-react';
import { generatePersonalFlashcards, deletePersonalFlashcards } from '../api';

function Flashcards({ flashcards, hasPersonalFlashcards, department, semester, subject, unit, onFlashcardsUpdate }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cards, setCards] = useState(flashcards);
  const [generating, setGenerating] = useState(false);
  const [showCustomCount, setShowCustomCount] = useState(false);
  const [customCount, setCustomCount] = useState(10);

  if (!flashcards || flashcards.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No flashcards available</p>
      </div>
    );
  }

  const currentCard = cards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleShuffle = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleGeneratePersonal = async () => {
    if (!department || !semester || !subject || !unit) return;
    
    const count = showCustomCount ? customCount : 10;
    
    if (count < 5 || count > 50) {
      alert('Please enter a number between 5 and 50');
      return;
    }

    setGenerating(true);
    try {
      const response = await generatePersonalFlashcards(department, semester, subject, unit, count);
      // Reload materials to get new flashcards
      if (onFlashcardsUpdate) {
        await onFlashcardsUpdate();
      }
      alert(`✅ Generated ${response.count} personalized flashcards!`);
      setShowCustomCount(false);
    } catch (error) {
      console.error('Error generating flashcards:', error);
      alert('Failed to generate flashcards. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleDeletePersonal = async () => {
    if (!confirm('Delete your personalized flashcards and revert to default?')) return;
    
    try {
      await deletePersonalFlashcards(department, semester, subject, unit);
      if (onFlashcardsUpdate) {
        await onFlashcardsUpdate();
      }
      alert('✅ Reverted to default flashcards');
    } catch (error) {
      console.error('Error deleting flashcards:', error);
      alert('Failed to delete flashcards. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Personalization Section */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h4 className="font-semibold text-gray-900">
                {hasPersonalFlashcards ? 'Your Personalized Flashcards' : 'Create Your Own Flashcards'}
              </h4>
            </div>
            <p className="text-sm text-gray-600">
              {hasPersonalFlashcards 
                ? 'You are viewing your personalized flashcards. Generate new ones or revert to default.'
                : 'Generate flashcards tailored to your learning style from the same PDF content.'}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!showCustomCount ? (
            <>
              <button
                onClick={handleGeneratePersonal}
                disabled={generating}
                className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
              >
                {generating ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    {hasPersonalFlashcards ? 'Regenerate' : 'Generate My Flashcards'}
                  </>
                )}
              </button>

              <button
                onClick={() => setShowCustomCount(true)}
                className="px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition text-sm font-medium"
              >
                Custom Count
              </button>

              {hasPersonalFlashcards && (
                <button
                  onClick={handleDeletePersonal}
                  className="flex items-center px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition text-sm font-medium"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Revert to Default
                </button>
              )}
            </>
          ) : (
            <div className="flex items-center gap-3 w-full">
              <input
                type="number"
                min="5"
                max="50"
                value={customCount}
                onChange={(e) => setCustomCount(parseInt(e.target.value) || 10)}
                className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                placeholder="10"
              />
              <span className="text-sm text-gray-600">cards (5-50)</span>
              <button
                onClick={handleGeneratePersonal}
                disabled={generating}
                className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-50 text-sm font-medium"
              >
                {generating ? 'Generating...' : 'Generate'}
              </button>
              <button
                onClick={() => setShowCustomCount(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 text-sm"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Card <span className="font-semibold text-primary-600">{currentIndex + 1}</span> of{' '}
          <span className="font-semibold">{cards.length}</span>
        </div>
        <button
          onClick={handleShuffle}
          className="flex items-center px-3 py-1.5 text-sm text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition"
        >
          <Shuffle className="w-4 h-4 mr-1" />
          Shuffle
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
        />
      </div>

      {/* Flashcard */}
      <div className="relative">
        <div
          className={`flip-card ${isFlipped ? 'flipped' : ''} cursor-pointer`}
          onClick={handleFlip}
        >
          <div className="flip-card-inner min-h-[300px]">
            {/* Front */}
            <div className="flip-card-front bg-gradient-to-br from-primary-500 to-primary-600 p-8 flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-primary-100 mb-4">QUESTION</p>
                <p className="text-xl md:text-2xl text-white font-medium leading-relaxed">
                  {currentCard.question}
                </p>
                <p className="text-sm text-primary-100 mt-6 flex items-center justify-center">
                  <RotateCw className="w-4 h-4 mr-1" />
                  Click to flip
                </p>
              </div>
            </div>

            {/* Back */}
            <div className="flip-card-back bg-gradient-to-br from-green-500 to-green-600 p-8 flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-green-100 mb-4">ANSWER</p>
                <p className="text-lg md:text-xl text-white leading-relaxed">
                  {currentCard.answer}
                </p>
                <p className="text-sm text-green-100 mt-6 flex items-center justify-center">
                  <RotateCw className="w-4 h-4 mr-1" />
                  Click to flip back
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hint text */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Click the card to see the {isFlipped ? 'question' : 'answer'}
        </p>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={handlePrevious}
          className="flex items-center px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-primary-500 hover:text-primary-600 transition font-medium"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Previous
        </button>

        <button
          onClick={handleNext}
          className="flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium"
        >
          Next
          <ChevronRight className="w-5 h-5 ml-1" />
        </button>
      </div>

      {/* Card List */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-700 mb-3">All Cards</h4>
        <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
          {cards.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setIsFlipped(false);
              }}
              className={`aspect-square rounded-lg border-2 transition ${
                index === currentIndex
                  ? 'border-primary-600 bg-primary-50 text-primary-600 font-semibold'
                  : 'border-gray-300 hover:border-primary-400 text-gray-600'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Flashcards;
