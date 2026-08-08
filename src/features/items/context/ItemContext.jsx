import { createContext, useContext, useReducer, useCallback } from 'react';

const ItemContext = createContext();

const initialState = {
  items: [
    { id: 1, title: 'İlkin Tapşırıq 1', description: 'React Router və Auth inteqrasiyası' },
    { id: 2, title: 'İlkin Tapşırıq 2', description: 'Optimistic UI və Reducer qurulması' },
  ],
  loading: false,
  error: null,
};

function itemReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM_OPTIMISTIC':
      return { ...state, items: [action.payload, ...state.items], error: null };
    case 'ADD_ITEM_ROLLBACK':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case 'DELETE_ITEM_OPTIMISTIC':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
        error: null,
      };
    case 'DELETE_ITEM_ROLLBACK':
      return { ...state, items: [action.payload, ...state.items] };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

export const ItemProvider = ({ children }) => {
  const [state, dispatch] = useReducer(itemReducer, initialState);

  const addItem = useCallback(async (newItemData) => {
    const tempId = Date.now();
    const optimisticItem = { ...newItemData, id: tempId };

    dispatch({ type: 'ADD_ITEM_OPTIMISTIC', payload: optimisticItem });

    try {
      // Имитация отправки на Mock API
      // await fetchWithAuth('/items', { method: 'POST', body: JSON.stringify(newItemData) });
    } catch (err) {
      dispatch({ type: 'ADD_ITEM_ROLLBACK', payload: tempId });
      dispatch({
        type: 'SET_ERROR',
        payload: 'Əlavə edilərkən xəta baş verdi (Optimistic Rollback)',
      });
    }
  }, []);

  const deleteItem = useCallback(
    async (id) => {
      const itemToDelete = state.items.find((item) => item.id === id);
      dispatch({ type: 'DELETE_ITEM_OPTIMISTIC', payload: id });

      try {
        // Имитация удаления на Mock API
        // await fetchWithAuth(`/items/${id}`, { method: 'DELETE' });
      } catch (err) {
        if (itemToDelete) {
          dispatch({ type: 'DELETE_ITEM_ROLLBACK', payload: itemToDelete });
        }
        dispatch({
          type: 'SET_ERROR',
          payload: 'Silinərkən xəta baş verdi (Optimistic Rollback)',
        });
      }
    },
    [state.items]
  );

  return (
    <ItemContext.Provider value={{ ...state, addItem, deleteItem }}>
      {children}
    </ItemContext.Provider>
  );
};

export const useItems = () => useContext(ItemContext);