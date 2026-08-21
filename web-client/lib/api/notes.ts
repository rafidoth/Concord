import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// --- Domain Models ---
export interface Note {
  id: string;
  content: string;
  createdAt: string;
}

// --- Query Keys Factory ---
// Centralized domain-shaped query keys to ensure consistency and easy invalidation
export const noteKeys = {
  all: ['notes'] as const,
  lists: () => [...noteKeys.all, 'list'] as const,
  list: (filters: string) => [...noteKeys.lists(), { filters }] as const,
  details: () => [...noteKeys.all, 'detail'] as const,
  detail: (id: string) => [...noteKeys.details(), id] as const,
};

// --- API Fetchers ---
// In a real app, these would use your authenticated fetcher 
// (e.g. passing the Auth0 token in the Authorization header)
const fetchNotes = async (): Promise<Note[]> => {
  // Simulating an API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', content: 'First note', createdAt: new Date().toISOString() },
        { id: '2', content: 'React Query is awesome', createdAt: new Date().toISOString() }
      ]);
    }, 1000);
  });
};

const createNote = async (content: string): Promise<Note> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: Math.random().toString(36).substring(7),
        content,
        createdAt: new Date().toISOString()
      });
    }, 1000);
  });
};

const deleteNote = async (id: string): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(), 1000);
  });
};

// --- Custom Hooks (Colocated Server State) ---

/**
 * Hook to fetch all notes.
 * Keeps server data out of global client state (Redux/Zustand) by managing it purely in RQ.
 */
export const useNotes = () => {
  return useQuery({
    queryKey: noteKeys.lists(),
    queryFn: fetchNotes,
  });
};

/**
 * Hook to create a new note with Optimistic Updates.
 */
export const useAddNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createNote,
    // When mutate is called:
    onMutate: async (newContent) => {
      // Cancel any outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: noteKeys.lists() });

      // Snapshot the previous value
      const previousNotes = queryClient.getQueryData<Note[]>(noteKeys.lists());

      // Optimistically update to the new value
      queryClient.setQueryData<Note[]>(noteKeys.lists(), (old) => {
        const optimisticNote: Note = {
          id: 'temp-id',
          content: newContent,
          createdAt: new Date().toISOString(),
        };
        return old ? [...old, optimisticNote] : [optimisticNote];
      });

      // Return a context object with the snapshotted value
      return { previousNotes };
    },
    // If the mutation fails, use the context returned from onMutate to roll back
    onError: (err, newContent, context) => {
      if (context?.previousNotes) {
        queryClient.setQueryData(noteKeys.lists(), context.previousNotes);
      }
    },
    // Always refetch after error or success to ensure synchronization
    onSettled: () => {
      // Targeted invalidation
      queryClient.invalidateQueries({ queryKey: noteKeys.lists() });
    },
  });
};

/**
 * Hook to delete a note with Optimistic Updates.
 */
export const useDeleteNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteNote,
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: noteKeys.lists() });

      const previousNotes = queryClient.getQueryData<Note[]>(noteKeys.lists());

      queryClient.setQueryData<Note[]>(noteKeys.lists(), (old) => {
        return old?.filter(note => note.id !== deletedId) ?? [];
      });

      return { previousNotes };
    },
    onError: (err, deletedId, context) => {
      if (context?.previousNotes) {
        queryClient.setQueryData(noteKeys.lists(), context.previousNotes);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: noteKeys.lists() });
    },
  });
};
