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
};
