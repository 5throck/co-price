/**
 * Swaps an item in an array with its neighbor in the specified direction.
 * Returns a new array (pure function).
 */
export function moveItemInArray<T>(array: T[], index: number, direction: 'up' | 'down'): T[] {
  if (index < 0 || index >= array.length) return array;
  
  const newArray = [...array];
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  
  if (targetIndex < 0 || targetIndex >= array.length) return array;
  
  // Swap elements
  [newArray[index], newArray[targetIndex]] = [newArray[targetIndex], newArray[index]];
  
  return newArray;
}
