import { parse, differenceInMinutes, format } from 'date-fns';

export const analyzeData = (data) => {
  if (!data || data.length === 0) return [];

  // Sort data by timestamp just in case
  const sortedData = [...data].sort((a, b) => {
    const dateA = new Date(a.timestamp);
    const dateB = new Date(b.timestamp);
    return dateA - dateB;
  });

  const idleEvents = [];
  let currentIdleStart = null;

  sortedData.forEach((record, index) => {
    const speed = parseFloat(record.speed);
    const timestamp = new Date(record.timestamp);

    if (isNaN(speed)) return;

    if (speed === 0) {
      if (!currentIdleStart) {
        currentIdleStart = timestamp;
      }
    } else {
      if (currentIdleStart) {
        // Idle period ended
        const endTime = timestamp;
        const duration = differenceInMinutes(endTime, currentIdleStart);
        
        // Only consider meaningful idle times (e.g., > 0 minutes)
        // Adjust threshold as needed. For now, we record all.
        idleEvents.push({
          id: idleEvents.length + 1,
          startTime: currentIdleStart,
          endTime: endTime,
          duration: duration,
          formattedStartTime: format(currentIdleStart, 'PPpp'),
          formattedEndTime: format(endTime, 'PPpp'),
        });
        currentIdleStart = null;
      }
    }
  });

  // Handle case where file ends with idle
  if (currentIdleStart) {
    const lastRecord = sortedData[sortedData.length - 1];
    const endTime = new Date(lastRecord.timestamp);
    const duration = differenceInMinutes(endTime, currentIdleStart);
    idleEvents.push({
      id: idleEvents.length + 1,
      startTime: currentIdleStart,
      endTime: endTime,
      duration: duration,
      formattedStartTime: format(currentIdleStart, 'PPpp'),
      formattedEndTime: format(endTime, 'PPpp'),
    });
  }

  return idleEvents;
};
