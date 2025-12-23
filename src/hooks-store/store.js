import { useEffect, useState } from "react";

let globleState = {};
let listeners = [];
let actions = {};

export const useStore = (shouldListen = true) => {
  const setState = useState(globleState)[1];

  const dispatch = (actionIdentifier, payload) => {
    const newState = actions[actionIdentifier](globleState, payload);
    globleState = { ...globleState, ...newState };

    for (const listener of listeners) {
      listener(globleState);
    }
  };

  useEffect(() => {
    if(shouldListen) {
    listeners.push(setState);

    }
    return () => {
      if(shouldListen){
      listeners = listeners.filter((li) => li !== setState);

      }
    };
  }, [setState, shouldListen]);

  return [globleState, dispatch];
};

export const initStore = (userActions, initialState) => {
  if (initialState) {
    globleState = { ...globleState, ...initialState };
  }

  // FIXED LINE
  actions = { ...actions, ...userActions };
};
