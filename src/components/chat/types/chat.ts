export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  type?:
    | 'text'
    | 'places'
    | 'group_selection'
    | 'event_creation'
    | 'quick_actions';
  data?: any;
}

export interface PlaceResult {
  name: string;
  place_id: string;
  address: string;
  location: { lat: number; lng: number };
  rating?: number;
  total_ratings?: number;
  open_now?: boolean;
}

export interface Group {
  id: string;
  name: string;
  memberCount: number;
  userRole: 'owner' | 'admin' | 'participant';
}

export interface ChatResponse {
  success: boolean;
  response?: string;
  type?: string;
  data?: any;
  location?: string;
  error?: string;
}
