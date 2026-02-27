export const initialStore = () => {
  return {
    contacts: []
  };
};

const CONTACT_ACTIONS = {
  SET_CONTACTS: "SET_CONTACTS",
  ADD_CONTACT: "ADD_CONTACT",
  UPDATE_CONTACT: "UPDATE_CONTACT",
  DELETE_CONTACT: "DELETE_CONTACT"
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {

    case CONTACT_ACTIONS.SET_CONTACTS:
      return {
        ...store,
        contacts: action.payload
      };

    case CONTACT_ACTIONS.ADD_CONTACT:
      return {
        ...store,
        contacts: [...store.contacts, action.payload]
      };

    case CONTACT_ACTIONS.UPDATE_CONTACT:
      return {
        ...store,
        contacts: store.contacts.map(contact =>
          contact.id === action.payload.id
            ? action.payload
            : contact
        )
      };

    case CONTACT_ACTIONS.DELETE_CONTACT:
      return {
        ...store,
        contacts: store.contacts.filter(
          contact => contact.id !== action.payload
        )
      };

    default:
      return store;
  }
}