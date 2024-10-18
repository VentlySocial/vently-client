import { ApiClient, Service } from '../utils/apiClient.js';
import { Category } from '../models/category.js';
import BaseApi from './baseApi.js';

export class CategoryApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public setup() {
        // No setup needed
    }

    public async getCategories(abortController?: AbortController): Promise<Category[] | null> {
        return await this.apiClient.get<Category[]>('/categories', abortController);
    }

    public async getCategoryById(uuid: string, abortController?: AbortController): Promise<Category | null> { 
      return await this.apiClient.get<Category>(`/category/${uuid}`, abortController);
    }

    public getEmojiUnicode(emojiName: string) {
        switch (emojiName) {
          case ":ticket:":
            return "&#x1F3AB;";                 // concert
          case ":black_joker:":
            return "&#x1F0CF;";                 // entertainment
          case ":weight_lifter:":
            return "&#x1F3CB;";                 // fitness
          case ":hamburger:":
            return "&#x1F354;";                 // food
          case ":briefcase:":
            return "&#x1F4BC;";                 // networking
          case ":clinking_glasses:":
            return "&#x1F942;";                 // nightlife
          case ":call_me_hand:":
            return "&#x1F919;";                 // social
          case ":beers:":
            return "&#x1F37B;";                 // bars
          case ":night_with_stars:":
            return "&#x1F303;";                 // rooftop
          case ":racing_motorcycle:":
            return "&#x1F3CD;";                 // motorsport
          case ":car:":
            return "&#x1F697;";                 // automotive
          case ":speedboat:":
            return "&#x1F6A4;";                 // watersports
          case ":snow_capped_mountain:":
            return "&#x1F3D4;";                 // hiking
          case ":skier:":
            return "&#x26F7;";                  // winter sports
          case ":feet:":
            return "&#x1F43E;";                 // pets
          case ":tada:":
            return "&#x1F389;";                 // festivities
          case ":spades:":
            return "&#x2660;";                  // cards
          case ":moneybag:":
            return "&#x1F4B0;";                 // finance
          case ":male-technologist:":
            return "&#x1F468;&#x200D;&#x1F4BB;"; // tech
          case ":camera_with_flash:":
            return "&#x1F4F8;";                 // creator
          case ":knife_fork_plate:":
            return "&#x1F37D;";                 // dinners
          case ":classical_building:":
            return "&#x1F3DB;";                 // governmental
          default:
            return ""; // Return an empty string or any fallback for unknown emoji names
        }
      }
      
}

export default new CategoryApi();
