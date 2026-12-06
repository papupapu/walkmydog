import { useState, useCallback, useEffect, useRef } from 'react';
import * as Location from 'expo-location';
import { haversineDistance } from '@/lib/geo';
import { saveWalk } from '@/lib/db-operations';
import type { Walk, WalkPoint } from '@/lib/db-operations';

type TrackingState = 'idle' | 'tracking' | 'paused';

interface UseWalkTrackingReturn {
  state: TrackingState;
  distance: number;
  duration: number;
  pace: number;
  startTracking: () => Promise<void>;
  pauseTracking: () => void;
  resumeTracking: () => void;
  endTracking: () => Promise<void>;
}

export function useWalkTracking(): UseWalkTrackingReturn {
  const [state, setState] = useState<TrackingState>('idle');
  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(0);
  const [pace, setPace] = useState(0);

  const watchIdRef = useRef<Location.LocationSubscription | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);
  const lastLocationRef = useRef<Location.LocationObject | null>(null);
  const pointsRef = useRef<WalkPoint[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const distanceRef = useRef<number>(0);

  const handleLocationUpdate = useCallback((location: Location.LocationObject) => {
    if (!lastLocationRef.current) {
      lastLocationRef.current = location;
      pointsRef.current.push({
        lat: location.coords.latitude,
        lng: location.coords.longitude,
        t: location.timestamp,
        alt: location.coords.altitude ?? 0,
        accuracy: location.coords.accuracy ?? 0,
      });
      return;
    }

    if (location.coords.accuracy && location.coords.accuracy > 30) {
      return;
    }

    const segmentDistance = haversineDistance(
      lastLocationRef.current.coords.latitude,
      lastLocationRef.current.coords.longitude,
      location.coords.latitude,
      location.coords.longitude
    );

    if (segmentDistance < 0.002) { return; }

    setDistance((prev) => prev + segmentDistance);
    lastLocationRef.current = location;
    pointsRef.current.push({
      lat: location.coords.latitude,
      lng: location.coords.longitude,
      t: location.timestamp,
      alt: location.coords.altitude ?? 0,
      accuracy: location.coords.accuracy ?? 0,
    });
  }, []);

  useEffect(() => { distanceRef.current = distance; }, [distance]);

  useEffect(() => {
    if (state === 'tracking') {
      intervalRef.current = setInterval(() => {
        const now = Date.now();
        const elapsed = Math.floor((now - startTimeRef.current - pausedTimeRef.current) / 1000);
        setDuration(elapsed);
        if (distance > 0 && elapsed > 0) {
          setPace((elapsed / 60) / distance);
        }
      }, 1000);
    } else {
      if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
    }
    return () => { if (intervalRef.current) { clearInterval(intervalRef.current); } };
  }, [state, distance]);

  const startTracking = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') throw new Error('Permesso posizione negato');
    const subscription = await Location.watchPositionAsync(
      { accuracy: Location.Accuracy.High, distanceInterval: 5, timeInterval: 3000 },
      handleLocationUpdate
    );
    watchIdRef.current = subscription;
    startTimeRef.current = Date.now();
    pausedTimeRef.current = 0;
    lastLocationRef.current = null;
    pointsRef.current = [];
    setState('tracking');
    setDistance(0);
    setDuration(0);
    setPace(0);
  }, [handleLocationUpdate]);

  const pauseTracking = useCallback(async () => {
    if (watchIdRef.current !== null) { watchIdRef.current.remove(); watchIdRef.current = null; }
    pausedTimeRef.current += Date.now() - startTimeRef.current;
    setState('paused');
  }, []);

  const resumeTracking = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') throw new Error('Permesso posizione negato');
    const subscription = await Location.watchPositionAsync(
      { accuracy: Location.Accuracy.High, distanceInterval: 5, timeInterval: 3000 },
      handleLocationUpdate
    );
    watchIdRef.current = subscription;
    startTimeRef.current = Date.now();
    setState('tracking');
  }, [handleLocationUpdate]);

  const endTracking = useCallback(async () => {
    if (watchIdRef.current !== null) { watchIdRef.current.remove(); watchIdRef.current = null; }
    const totalDuration = Math.floor((Date.now() - startTimeRef.current - pausedTimeRef.current) / 1000);
    const finalDistance = distanceRef.current;
    if (pointsRef.current.length > 1 && totalDuration > 0) {
      const walk: Omit<Walk, 'id'> = {
        dogId: 'default',
        startedAt: new Date(startTimeRef.current).toISOString(),
        endedAt: new Date().toISOString(),
        distanceM: Math.round(finalDistance * 1000),
        durationS: totalDuration,
        avgSpeed: finalDistance / (totalDuration / 3600),
        routeJson: JSON.stringify(pointsRef.current),
        summary: `${finalDistance.toFixed(2)} km in ${Math.floor(totalDuration / 60)} min`,
        createdAt: new Date().toISOString(),
      };
      await saveWalk(walk);
    }
    setState('idle');
    setDistance(0);
    setDuration(0);
    setPace(0);
  }, []);

  return { state, distance, duration, pace, startTracking, pauseTracking, resumeTracking, endTracking };
}