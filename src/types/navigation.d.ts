export type RootTabParamList = {
  HomeStack: undefined;
  Cards: undefined;
  Scan: undefined;
  Settings: undefined;
};

export type HomeStackParamList = {
  Dashboard: undefined;
  CardDetails: { cardId: string } | undefined;
  Scan: undefined;
  History: undefined;
};

export type SettingsStackParamList = {
  SettingsMain: undefined;
  History: undefined;
};

export type CafeStackParamList = {
  CafeTabs: undefined;
  CreateOffer: undefined;
};

export type CafeTabParamList = {
  Offers: undefined;
  Scan: undefined;
  Settings: undefined;
};
