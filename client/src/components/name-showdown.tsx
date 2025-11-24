import { useState, useEffect } from 'react';
import { GeneratedName } from '@/types/names';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Trophy, Sparkles, RotateCcw, X, Heart, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface NameShowdownProps {
  names: GeneratedName[];
  onClose: () => void;
  onSaveWinner?: (name: GeneratedName) => void;
}

type GameState = 'intro' | 'battle' | 'winner';

export function NameShowdown({ names, onClose, onSaveWinner }: NameShowdownProps) {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [contestants, setContestants] = useState<GeneratedName[]>([]);
  const [currentPair, setCurrentPair] = useState<[GeneratedName, GeneratedName] | null>(null);
  const [winner, setWinner] = useState<GeneratedName | null>(null);
  const [round, setRound] = useState(1);
  const [totalRounds, setTotalRounds] = useState(0);
  const [selectedCard, setSelectedCard] = useState<'left' | 'right' | null>(null);
  const [roundStartSize, setRoundStartSize] = useState(0);

  useEffect(() => {
    // Initialize contestants with shuffled names
    const shuffled = [...names].sort(() => Math.random() - 0.5);
    setContestants(shuffled);
    setTotalRounds(Math.ceil(Math.log2(shuffled.length)));
  }, [names]);

  const startGame = () => {
    if (contestants.length >= 2) {
      setCurrentPair([contestants[0], contestants[1]]);
      setRoundStartSize(contestants.length);
      setGameState('battle');
    }
  };

  const selectWinner = (selectedName: GeneratedName, side: 'left' | 'right') => {
    setSelectedCard(side);

    setTimeout(() => {
      const remaining = contestants.slice(2);
      const newContestants = [...remaining, selectedName];

      if (newContestants.length === 1) {
        // We have a winner!
        setWinner(newContestants[0]);
        setGameState('winner');
        // Trigger confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } else {
        // Update contestants
        setContestants(newContestants);
        
        // Check if we completed a full round
        // A round is complete when we've reduced the contestants to half the starting size
        const nextRoundSize = Math.ceil(roundStartSize / 2);
        if (newContestants.length <= nextRoundSize && roundStartSize > nextRoundSize) {
          // Completed this round, start next round
          setRound(round + 1);
          setRoundStartSize(newContestants.length);
        }
        
        // Set next pair (always the first two from the updated contestants)
        setCurrentPair([newContestants[0], newContestants[1]]);
      }
      setSelectedCard(null);
    }, 600);
  };

  const restart = () => {
    const shuffled = [...names].sort(() => Math.random() - 0.5);
    setContestants(shuffled);
    setRound(1);
    setRoundStartSize(0);
    setWinner(null);
    setGameState('intro');
  };

  const handleSaveWinner = () => {
    if (winner && onSaveWinner) {
      onSaveWinner(winner);
    }
  };

  if (gameState === 'intro') {
    return (
      <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="p-8 md:p-12 text-center relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-4 right-4"
              data-testid="button-close-showdown"
            >
              <X className="w-5 h-5" />
            </Button>

            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full mb-4">
                <Trophy className="w-10 h-10 text-primary-foreground" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Name Showdown!
              </h2>
              <p className="text-lg text-muted-foreground max-w-lg mx-auto">
                Face off your favorite names in an exciting tournament. Choose your winner one battle at a time!
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8 max-w-md mx-auto">
              <div className="p-4 bg-accent/50 rounded-lg">
                <div className="text-3xl font-bold text-primary">{names.length}</div>
                <div className="text-xs text-muted-foreground">Names</div>
              </div>
              <div className="p-4 bg-accent/50 rounded-lg">
                <div className="text-3xl font-bold text-secondary">{totalRounds}</div>
                <div className="text-xs text-muted-foreground">Rounds</div>
              </div>
              <div className="p-4 bg-accent/50 rounded-lg">
                <div className="text-3xl font-bold text-accent-foreground flex items-center justify-center gap-1">
                  <Zap className="w-6 h-6" />2
                </div>
                <div className="text-xs text-muted-foreground">Minutes</div>
              </div>
            </div>

            <Button
              onClick={startGame}
              size="lg"
              className="px-12 py-6 text-lg rounded-2xl shadow-lg"
              data-testid="button-start-showdown"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Tournament
            </Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (gameState === 'battle' && currentPair) {
    const [leftName, rightName] = currentPair;
    const remaining = contestants.length;

    return (
      <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 overflow-y-auto">
        <div className="min-h-screen flex flex-col p-4 md:p-8">
          {/* Progress Header */}
          <div className="sticky top-0 bg-card/95 backdrop-blur-md border border-border rounded-xl p-4 mb-8 shadow-sm z-10">
            <div className="flex items-center justify-between max-w-4xl mx-auto">
              <div>
                <div className="text-lg font-semibold">Round {round} of {totalRounds}</div>
                <div className="text-sm text-muted-foreground">{remaining} names remaining</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden sm:block w-32 h-2 bg-accent rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                    style={{ width: `${((names.length - remaining) / names.length) * 100}%` }}
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  data-testid="button-close-battle"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Battle Arena */}
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full max-w-5xl">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-semibold mb-2">Which name do you prefer?</h3>
                <p className="text-muted-foreground">Click on your favorite</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={leftName.id}
                    initial={{ x: -100, opacity: 0, scale: 0.9 }}
                    animate={{ x: 0, opacity: 1, scale: selectedCard === 'right' ? 0.95 : 1 }}
                    exit={{ x: -200, opacity: 0, rotate: -5 }}
                    transition={{ duration: 0.3 }}
                    style={{ pointerEvents: selectedCard ? 'none' : 'auto' }}
                  >
                    <button
                      onClick={() => selectWinner(leftName, 'left')}
                      disabled={selectedCard !== null}
                      className="w-full text-left"
                      data-testid="card-left-name"
                    >
                      <Card
                        className={`p-8 md:p-12 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
                          selectedCard === 'left'
                            ? 'scale-105 rotate-1 shadow-2xl ring-2 ring-primary'
                            : selectedCard === 'right'
                            ? 'opacity-50'
                            : ''
                        }`}
                      >
                        <div className="text-center">
                          {leftName.category && (
                            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium mb-4">
                              {leftName.category}
                            </div>
                          )}
                          <h4 className="text-4xl md:text-5xl font-bold mb-4">{leftName.name}</h4>
                          {leftName.meaning && (
                            <p className="text-sm text-muted-foreground mb-2">{leftName.meaning}</p>
                          )}
                          {leftName.origin && (
                            <p className="text-xs text-muted-foreground">Origin: {leftName.origin}</p>
                          )}
                          <div className="mt-4 text-xs text-muted-foreground">
                            {leftName.syllables} syllable{leftName.syllables !== 1 ? 's' : ''}
                          </div>
                        </div>
                      </Card>
                    </button>
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={rightName.id}
                    initial={{ x: 100, opacity: 0, scale: 0.9 }}
                    animate={{ x: 0, opacity: 1, scale: selectedCard === 'left' ? 0.95 : 1 }}
                    exit={{ x: 200, opacity: 0, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    style={{ pointerEvents: selectedCard ? 'none' : 'auto' }}
                  >
                    <button
                      onClick={() => selectWinner(rightName, 'right')}
                      disabled={selectedCard !== null}
                      className="w-full text-left"
                      data-testid="card-right-name"
                    >
                      <Card
                        className={`p-8 md:p-12 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
                          selectedCard === 'right'
                            ? 'scale-105 -rotate-1 shadow-2xl ring-2 ring-secondary'
                            : selectedCard === 'left'
                            ? 'opacity-50'
                            : ''
                        }`}
                      >
                        <div className="text-center">
                          {rightName.category && (
                            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-medium mb-4">
                              {rightName.category}
                            </div>
                          )}
                          <h4 className="text-4xl md:text-5xl font-bold mb-4">{rightName.name}</h4>
                          {rightName.meaning && (
                            <p className="text-sm text-muted-foreground mb-2">{rightName.meaning}</p>
                          )}
                          {rightName.origin && (
                            <p className="text-xs text-muted-foreground">Origin: {rightName.origin}</p>
                          )}
                          <div className="mt-4 text-xs text-muted-foreground">
                            {rightName.syllables} syllable{rightName.syllables !== 1 ? 's' : ''}
                          </div>
                        </div>
                      </Card>
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'winner' && winner) {
    return (
      <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, type: 'spring' }}
          className="max-w-2xl w-full"
        >
          <Card className="p-8 md:p-12 text-center relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />

            <div className="relative">
              <motion.div
                initial={{ rotate: -180, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full mb-6 shadow-2xl"
              >
                <Trophy className="w-12 h-12 text-white" />
              </motion.div>

              <h2 className="text-5xl md:text-6xl font-bold mb-4">
                Your Winner!
              </h2>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mb-8"
              >
                {winner.category && (
                  <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                    {winner.category}
                  </div>
                )}
                <h3 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-4">
                  {winner.name}
                </h3>
                {winner.meaning && (
                  <p className="text-lg text-muted-foreground mb-2">"{winner.meaning}"</p>
                )}
                {winner.origin && (
                  <p className="text-sm text-muted-foreground">From {winner.origin}</p>
                )}
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
              >
                <div className="p-4 bg-accent/30 rounded-lg">
                  <div className="text-2xl font-bold">{winner.gender || 'Any'}</div>
                  <div className="text-xs text-muted-foreground">Gender</div>
                </div>
                <div className="p-4 bg-accent/30 rounded-lg">
                  <div className="text-2xl font-bold">{winner.syllables}</div>
                  <div className="text-xs text-muted-foreground">Syllables</div>
                </div>
                <div className="p-4 bg-accent/30 rounded-lg">
                  <div className="text-2xl font-bold">{names.length}</div>
                  <div className="text-xs text-muted-foreground">Competed</div>
                </div>
                <div className="p-4 bg-accent/30 rounded-lg">
                  <div className="text-2xl font-bold">{totalRounds}</div>
                  <div className="text-xs text-muted-foreground">Rounds</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Button
                  onClick={handleSaveWinner}
                  size="lg"
                  className="px-8 py-6 text-lg rounded-xl shadow-lg"
                  data-testid="button-save-winner"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Save to Favorites
                </Button>
                <Button
                  onClick={restart}
                  variant="outline"
                  size="lg"
                  className="px-8 py-6 text-lg rounded-xl"
                  data-testid="button-play-again"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Play Again
                </Button>
                <Button
                  onClick={onClose}
                  variant="ghost"
                  size="lg"
                  className="px-8 py-6 text-lg rounded-xl"
                  data-testid="button-close-winner"
                >
                  Close
                </Button>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return null;
}
