export enum EditorCommand {
  BOLD = 'bold',
  ITALIC = 'italic',
  UNDERLINE = 'underline',
  JUSTIFY_LEFT = 'justifyLeft',
  JUSTIFY_CENTER = 'justifyCenter',
  JUSTIFY_RIGHT = 'justifyRight',
}

export interface AIState {
  isLoading: boolean;
  error: string | null;
  suggestion: string | null;
}
