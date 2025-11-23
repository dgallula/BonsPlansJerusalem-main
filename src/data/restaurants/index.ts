import { Restaurant } from '../../types/restaurant';
import { denayaRestaurant } from './denaya';
import { mamillaRestaurant } from './mamilla';
import { eucalyptusRestaurant } from './eucalyptus';
import { halaviHatzarRestaurant } from './halavi-hatzar';
import { sushiBarJerusalemRestaurant } from './sushi-bar-jerusalem';
import { haiPizzaRestaurant } from './hai-pizza';

export const restaurants: Restaurant[] = [
  denayaRestaurant,
  mamillaRestaurant,
  eucalyptusRestaurant,
  halaviHatzarRestaurant,
  sushiBarJerusalemRestaurant,
  haiPizzaRestaurant
];

export * from './types';