import {Permission} from 'src/app/model';
import {AuthenticationActions, AuthenticationActionTypes} from 'src/app/store/actions';

export interface State {
  // is the user authenticated?
  isAuthenticated: boolean;
  // if authenticated, there should be a user object either from a dispatched action
  // or due to the initial state loaded from localStorage
  user: Permission | null;
  errorMessage: string | null;
}

// set the initial state with localStorage
export const initialState: State = {
  isAuthenticated: localStorage.getItem('PERMISSION') !== null,
  user: JSON.parse(localStorage.getItem('PERMISSION')),
  errorMessage: null
};

export function AccountReducer(state = initialState, action: AuthenticationActions): State {
  switch (action.type) {
    case AuthenticationActionTypes.LOGIN_SUCCESS: {
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        errorMessage: null
      };
    }
    case AuthenticationActionTypes.LOGIN_FAILURE: {
      return {
        ...state,
        errorMessage: 'Wrong credentials.'
      };
    }
    case AuthenticationActionTypes.LOGOUT: {
      return initialState;
    }
    default: {
      return state;
    }
  }
}
