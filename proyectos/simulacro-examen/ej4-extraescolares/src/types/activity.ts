export interface Activity {
  readonly id: number;
  name: string;
  places: number; // plazas totales
  enrolled: number; // inscritos (nunca más que places)
}

export interface AppState {
  activities: readonly Activity[];
  search: string;
}
