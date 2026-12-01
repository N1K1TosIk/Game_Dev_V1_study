import './style.css';
import { createGame } from './game/config';
import { initYandexMetrika } from './game/gameMetrics';

initYandexMetrika();
createGame('game');
