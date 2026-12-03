import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import * as THREE from 'three';
import { geoEquirectangular, geoInterpolate, geoPath } from 'd3-geo';
import { feature as topoFeature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import worldAtlasUrl from 'world-atlas/countries-50m.json?url';
import { BrandLoadingIndicator } from './BrandLoadingIndicator';

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 400;
const SOURCE = { latitude: 19.076, longitude: 72.8777 };

const EXPORT_MARKETS = [
  { name: 'United Kingdom', shortName: 'United Kingdom', mapLabel: 'UK', code: 'UK', region: 'Europe', latitude: 51.5072, longitude: -0.1276, labelOffset: { x: -14, y: -12 } },
  { name: 'United Arab Emirates', shortName: 'United Arab Emirates', mapLabel: 'UAE', code: 'UAE', region: 'Middle East', latitude: 25.2048, longitude: 55.2708, labelOffset: { x: 18, y: -12 } },
  { name: 'United States', shortName: 'United States', mapLabel: 'USA', code: 'US', region: 'North America', latitude: 40.7128, longitude: -74.006, labelOffset: { x: 0, y: -12 } },
  { name: 'Australia', shortName: 'Australia', mapLabel: 'AU', code: 'AU', region: 'Oceania', latitude: -33.8688, longitude: 151.2093, labelOffset: { x: 0, y: -12 } },
  { name: 'South Africa', shortName: 'South Africa', mapLabel: 'ZA', code: 'ZA', region: 'Africa', latitude: -26.2041, longitude: 28.0473, labelOffset: { x: -24, y: 14 } },
  { name: 'Brazil', shortName: 'Brazil', mapLabel: 'BR', code: 'BR', region: 'South America', latitude: -23.5505, longitude: -46.6333, labelOffset: { x: 0, y: -12 } },
  { name: 'Saudi Arabia', shortName: 'Saudi Arabia', mapLabel: 'SA', code: 'SA', region: 'Middle East', latitude: 24.7136, longitude: 46.6753, labelOffset: { x: -28, y: 14 } },
  { name: 'Germany', shortName: 'Germany', mapLabel: 'DE', code: 'DE', region: 'Europe', latitude: 52.52, longitude: 13.405, labelOffset: { x: 24, y: -12 } },
  { name: 'Romania', shortName: 'Romania', mapLabel: 'RO', code: 'RO', region: 'Europe', latitude: 44.4268, longitude: 26.1025, labelOffset: { x: 20, y: 16 } },
  { name: 'Kenya', shortName: 'Kenya', mapLabel: 'KE', code: 'KE', region: 'Africa', latitude: -1.2864, longitude: 36.8172, labelOffset: { x: -22, y: -12 } },
  { name: 'Ghana', shortName: 'Ghana', mapLabel: 'GH', code: 'GH', region: 'Africa', latitude: 5.6037, longitude: -0.187, labelOffset: { x: -8, y: -12 } },
  { name: 'France', shortName: 'France', mapLabel: 'FR', code: 'FR', region: 'Europe', latitude: 48.8566, longitude: 2.3522, labelOffset: { x: -22, y: -14 } },
  { name: 'Italy', shortName: 'Italy', mapLabel: 'IT', code: 'IT', region: 'Europe', latitude: 41.9028, longitude: 12.4964, labelOffset: { x: -16, y: 14 } },
  { name: 'Spain', shortName: 'Spain', mapLabel: 'ES', code: 'ES', region: 'Europe', latitude: 40.4168, longitude: -3.7038, labelOffset: { x: -12, y: 18 } },
  { name: 'Poland', shortName: 'Poland', mapLabel: 'PL', code: 'PL', region: 'Europe', latitude: 52.2297, longitude: 21.0122, labelOffset: { x: 18, y: -12 } },
  { name: 'Algeria', shortName: 'Algeria', mapLabel: 'DZ', code: 'DZ', region: 'Africa', latitude: 36.7538, longitude: 3.0588, labelOffset: { x: -18, y: -14 } },
  { name: 'Greece', shortName: 'Greece', mapLabel: 'GR', code: 'GR', region: 'Europe', latitude: 37.9838, longitude: 23.7275, labelOffset: { x: 10, y: 18 } },
  { name: 'Nigeria', shortName: 'Nigeria', mapLabel: 'NG', code: 'NG', region: 'Africa', latitude: 9.0765, longitude: 7.3986, labelOffset: { x: 18, y: -12 } },
  { name: 'Ethiopia', shortName: 'Ethiopia', mapLabel: 'ET', code: 'ET', region: 'Africa', latitude: 9.03, longitude: 38.74, labelOffset: { x: 18, y: 14 } },
  { name: 'Egypt', shortName: 'Egypt', mapLabel: 'EG', code: 'EG', region: 'Africa', latitude: 30.0444, longitude: 31.2357, labelOffset: { x: -10, y: -14 } },
];

type CountriesTopology = Topology<{ countries: GeometryCollection }>;

interface MapPoint {
  x: number;
  y: number;
}

interface TradeMapData {
  countries: { id: string; path: string }[];
  source: MapPoint;
  destinations: MapPoint[];
  routes: MapPoint[][];
}

function projectTradeMap(topology: CountriesTopology): TradeMapData {
  const countries = topoFeature(topology, topology.objects.countries).features.filter(
    (country) => String(country.id) !== '010'
  );
  const projection = geoEquirectangular().fitExtent(
    [
      [18, 12],
      [MAP_WIDTH - 18, MAP_HEIGHT - 12],
    ],
    { type: 'FeatureCollection', features: countries }
  );
  const pathGenerator = geoPath(projection);
  const projectedCountries = countries.flatMap((country, index) => {
    const path = pathGenerator(country);
    return path
      ? [{ id: `${String(country.id ?? 'country')}-${index}`, path }]
      : [];
  });

  const project = (longitude: number, latitude: number): MapPoint => {
    const point = projection([longitude, latitude]);
    if (!point) {
      throw new Error(
        `Unable to project trade destination at ${longitude}, ${latitude}.`
      );
    }
    return { x: point[0], y: point[1] };
  };

  const routes = EXPORT_MARKETS.map((market) => {
    const interpolate = geoInterpolate(
      [SOURCE.longitude, SOURCE.latitude],
      [market.longitude, market.latitude]
    );
    return Array.from({ length: 65 }, (_, index) => {
      const [longitude, latitude] = interpolate(index / 64);
      return project(longitude, latitude);
    });
  });

  return {
    countries: projectedCountries,
    source: project(SOURCE.longitude, SOURCE.latitude),
    destinations: EXPORT_MARKETS.map((market) =>
      project(market.longitude, market.latitude)
    ),
    routes,
  };
}

function toScenePoint(point: MapPoint, z: number) {
  return new THREE.Vector3(
    point.x - MAP_WIDTH / 2,
    MAP_HEIGHT / 2 - point.y,
    z
  );
}

export function GlobalTradeAnimation({
  customLogoUrl,
}: {
  customLogoUrl?: string | null;
}) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mapData, setMapData] = useState<TradeMapData | null>(null);
  const [mapError, setMapError] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState<{
    marketIndex: number;
    phase: 'idle' | 'in-transit' | 'arrived';
  }>({ marketIndex: 0, phase: 'idle' });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();

    const loadCountryBoundaries = async () => {
      try {
        const response = await fetch(worldAtlasUrl, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Country data request failed (${response.status}).`);
        }
        const topology = (await response.json()) as CountriesTopology;
        setMapData(projectTradeMap(topology));
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error('Unable to load the export world map.', error);
        setMapError(
          'World map data is unavailable. Export destinations are listed alongside.'
        );
      }
    };

    void loadCountryBoundaries();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const container = mapRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || !mapData) return;
    const shouldAnimate =
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
    } catch (error) {
      console.error('Unable to initialize the export route animation.', error);
      setMapError(
        'Route animation is unavailable. Country boundaries and destinations remain visible.'
      );
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      -MAP_WIDTH / 2,
      MAP_WIDTH / 2,
      MAP_HEIGHT / 2,
      -MAP_HEIGHT / 2,
      0.1,
      10
    );
    camera.position.z = 5;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);

    const routeCurves = mapData.routes.map((route) => {
      const curve = new THREE.CatmullRomCurve3(
        route.map((point) => toScenePoint(point, 0.08)),
        false,
        'centripetal'
      );
      const routeGeometry = new THREE.BufferGeometry().setFromPoints(
        curve.getPoints(80)
      );
      const routeLine = new THREE.Line(
        routeGeometry,
        new THREE.LineDashedMaterial({
          color: '#0098DB',
          dashSize: 10,
          gapSize: 7,
          transparent: true,
          opacity: 0.72,
          depthTest: false,
        })
      );
      routeLine.computeLineDistances();
      scene.add(routeLine);

      return curve;
    });

    const deliveryMarkerGeometry = new THREE.CircleGeometry(4, 16);
    const deliveryMarkerMaterial = new THREE.MeshBasicMaterial({
      color: '#F98740',
      depthTest: false,
    });
    const deliveryMarkers = routeCurves.map(() => {
      const marker = new THREE.Mesh(
        deliveryMarkerGeometry,
        deliveryMarkerMaterial
      );
      marker.visible = false;
      scene.add(marker);
      return marker;
    });

    const travelDuration = 3.6;
    const arrivalDuration = 0.9;
    const launchSpacing = 0.8;
    const cycleDuration =
      routeCurves.length * launchSpacing + travelDuration + arrivalDuration + 1.2;

    const destinationGeometry = new THREE.CircleGeometry(4.5, 18);
    const destinationMaterial = new THREE.MeshBasicMaterial({
      color: '#0098DB',
      depthTest: false,
    });
    [mapData.source, ...mapData.destinations].forEach((point) => {
      const marker = new THREE.Mesh(destinationGeometry, destinationMaterial);
      marker.position.copy(toScenePoint(point, 0.1));
      scene.add(marker);
    });

    let frameId = 0;
    let isVisible = false;
    let disposed = false;
    let lastStatusKey = '';

    const resizeRenderer = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height, false);
      canvas.style.width = '100%';
      canvas.style.height = '100%';
    };
    const resizeObserver = new ResizeObserver(resizeRenderer);
    resizeObserver.observe(container);
    resizeRenderer();

    const renderFrame = (time: number) => {
      if (!isVisible || disposed) return;
      frameId = window.requestAnimationFrame(renderFrame);

      if (shouldAnimate) {
        const cycleTime = (time / 1000) % cycleDuration;
        let arrivingIndex: number | null = null;
        let nextTransitIndex: number | null = null;
        let shortestTravelRemaining = Number.POSITIVE_INFINITY;

        routeCurves.forEach((curve, index) => {
          let elapsed = cycleTime - index * launchSpacing;
          if (elapsed < 0) elapsed += cycleDuration;

          const marker = deliveryMarkers[index];
          if (elapsed < travelDuration) {
            marker.visible = true;
            marker.position.copy(curve.getPoint(elapsed / travelDuration));
            const travelRemaining = travelDuration - elapsed;
            if (travelRemaining < shortestTravelRemaining) {
              shortestTravelRemaining = travelRemaining;
              nextTransitIndex = index;
            }
          } else if (elapsed < travelDuration + arrivalDuration) {
            marker.visible = true;
            marker.position.copy(curve.getPoint(1));
            arrivingIndex = index;
          } else {
            marker.visible = false;
          }
        });

        const phase =
          arrivingIndex !== null
            ? 'arrived'
            : nextTransitIndex !== null
              ? 'in-transit'
              : 'idle';
        const marketIndex = arrivingIndex ?? nextTransitIndex ?? 0;
        const statusKey = `${marketIndex}:${phase}`;
        if (statusKey !== lastStatusKey) {
          lastStatusKey = statusKey;
          setDeliveryStatus({ marketIndex, phase });
        }
      }

      renderer.render(scene, camera);
    };
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && frameId === 0) {
        frameId = window.requestAnimationFrame(renderFrame);
      } else if (!isVisible && frameId !== 0) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    });
    intersectionObserver.observe(container);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();

      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          geometries.add(object.geometry);
          const meshMaterials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          meshMaterials.forEach((material) => materials.add(material));
        }
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
    };
  }, [mapData]);

  const activeMarket = EXPORT_MARKETS[deliveryStatus.marketIndex];

  return (
    <section
      aria-label="Animated export routes from India"
      className="scroll-mt-[84px] min-h-[calc(100svh-84px)] bg-[#F5F9FB] text-light-on-surface sm:min-h-0"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="max-w-[1440px] mx-auto flex w-full min-h-[calc(100svh-84px)] flex-col justify-center px-3 py-4 sm:min-h-0 sm:justify-start sm:px-gutter-lg sm:py-8 lg:min-h-[calc(100svh-88px)] lg:justify-center lg:py-0"
      >
        <div className="grid items-start gap-4 sm:gap-5 lg:w-full lg:grid-cols-1">
          <div
            ref={mapRef}
            role="region"
            aria-label={`Export route map with ${EXPORT_MARKETS.length} global markets`}
            aria-busy={!mapData && !mapError}
            className="relative min-w-0 w-full aspect-[5/2] overflow-hidden rounded-3xl border border-[#DCE8EE] bg-[radial-gradient(ellipse_at_50%_45%,#FFFFFF_0%,#F2F9FC_64%,#E8F3F8_100%)] shadow-sm"
          >
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {mapData?.countries.map((country) => (
                <path
                  key={country.id}
                  d={country.path}
                  fill="#EAF3F7"
                  fillRule="evenodd"
                  stroke="#AFC4CE"
                  strokeWidth="0.9"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            />
            {mapData && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute z-10 rounded-full border border-white/80 bg-white/95 px-2 py-1 font-label text-[10px] text-light-primary shadow-sm"
                style={{
                  left: `${(mapData.source.x / MAP_WIDTH) * 100}%`,
                  top: `${(mapData.source.y / MAP_HEIGHT) * 100}%`,
                  transform: 'translate(-50%, 8px)',
                }}
              >
                India
              </span>
            )}
            {mapData &&
              EXPORT_MARKETS.map((market, index) => {
                const destination = mapData.destinations[index];
                const isActive =
                  deliveryStatus.phase !== 'idle' &&
                  deliveryStatus.marketIndex === index;
                const isArrived =
                  deliveryStatus.phase === 'arrived' &&
                  deliveryStatus.marketIndex === index;

                if (!isActive) return null;

                return (
                  <span
                    key={market.code}
                    aria-hidden="true"
                    className={`pointer-events-none absolute z-10 rounded-full border px-2 py-1 font-label text-[10px] shadow-sm ${isArrived
                      ? 'border-[#0098DB] bg-white text-[#0078AE]'
                      : 'border-white/80 bg-white/90 text-light-primary'
                      }`}
                    style={{
                      left: `${(destination.x / MAP_WIDTH) * 100}%`,
                      top: `${(destination.y / MAP_HEIGHT) * 100}%`,
                      transform: `translate(calc(-50% + ${market.labelOffset.x}px), calc(-100% - 8px + ${market.labelOffset.y}px))`,
                    }}
                  >
                    {market.mapLabel}
                  </span>
                );
              })}
            {mapError && (
              <p
                role="status"
                className="absolute inset-x-4 bottom-3 z-10 rounded-lg bg-white/90 px-3 py-2 text-center font-body text-body-sm text-light-secondary shadow-sm"
              >
                {mapError}
              </p>
            )}
            {!mapData && !mapError && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/70">
                <BrandLoadingIndicator
                  label="Loading export map"
                  customLogoUrl={customLogoUrl}
                  size="sm"
                />
              </div>
            )}
          </div>
        </div>
        <p aria-atomic="true" aria-live="polite" className="sr-only">
          {deliveryStatus.phase === 'arrived' ? activeMarket.shortName : ''}
        </p>
      </motion.div>
    </section>
  );
}
