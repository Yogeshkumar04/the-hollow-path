"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  characters,
  relationshipNodes,
  relationships,
  type Character,
  type Relationship,
} from "@/lib/content";

type RelationshipGraphProps = {
  focusSlug?: string;
  compact?: boolean;
};

const relationColor: Record<Relationship["type"], string> = {
  ally: "rgba(184, 155, 94, 0.82)",
  mentor: "rgba(185, 192, 201, 0.72)",
  rival: "rgba(179, 38, 46, 0.92)",
  unknown: "rgba(122, 125, 132, 0.74)",
};

export function RelationshipGraph({ focusSlug, compact = false }: RelationshipGraphProps) {
  const [activeSlug, setActiveSlug] = useState(focusSlug ?? "kael-veyr");
  const characterMap = useMemo(
    () => new Map(characters.map((character) => [character.slug, character])),
    [],
  );
  const nodeMap = useMemo(
    () => new Map(relationshipNodes.map((node) => [node.slug, node])),
    [],
  );

  const activeRelationships = relationships.filter(
    (relationship) =>
      relationship.source === activeSlug || relationship.target === activeSlug,
  );

  function isRelationshipActive(relationship: Relationship) {
    return relationship.source === activeSlug || relationship.target === activeSlug;
  }

  function getCharacter(slug: string): Character {
    const character = characterMap.get(slug);
    if (!character) {
      throw new Error(`Missing character for relationship graph node: ${slug}`);
    }
    return character;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="archive-border glass-panel relative min-h-[28rem] overflow-hidden rounded-lg p-4">
        <svg
          viewBox="0 0 100 100"
          role="img"
          aria-labelledby="relationship-graph-title relationship-graph-desc"
          className="h-full min-h-[26rem] w-full"
        >
          <title id="relationship-graph-title">Character relationship graph</title>
          <desc id="relationship-graph-desc">
            Interactive graph showing alliances, rivalries, mentorship, and unknown
            tension between THE HOLLOW PATH characters.
          </desc>
          <defs>
            <radialGradient id="nodeGlow">
              <stop offset="0%" stopColor="rgba(232,225,210,0.36)" />
              <stop offset="100%" stopColor="rgba(179,38,46,0)" />
            </radialGradient>
            <filter id="redGlow">
              <feGaussianBlur stdDeviation="1.4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <motion.path
            data-svg-draw
            d="M50 8 C63 22 75 40 69 58 C62 80 37 83 25 66 C12 46 24 19 50 8Z"
            fill="none"
            stroke="rgba(185,192,201,0.12)"
            strokeWidth="0.4"
            strokeDasharray="1 3"
          />

          {relationships.map((relationship) => {
            const source = nodeMap.get(relationship.source);
            const target = nodeMap.get(relationship.target);
            if (!source || !target) {
              return null;
            }

            const active = isRelationshipActive(relationship);
            return (
              <motion.g key={`${relationship.source}-${relationship.target}`}>
                <line
                  data-svg-draw
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke={relationColor[relationship.type]}
                  strokeWidth={active ? 0.72 : 0.28}
                  strokeOpacity={active ? 0.94 : 0.24}
                  strokeLinecap="round"
                />
                {active ? (
                  <text
                    x={(source.x + target.x) / 2}
                    y={(source.y + target.y) / 2 - 1.8}
                    textAnchor="middle"
                    className="fill-silver/70 font-mono text-[2.2px] uppercase tracking-[0.18em]"
                  >
                    {relationship.label}
                  </text>
                ) : null}
              </motion.g>
            );
          })}

          {relationshipNodes.map((node) => {
            const character = getCharacter(node.slug);
            const active = node.slug === activeSlug;
            const focused = focusSlug === node.slug;
            return (
              <g key={node.slug}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={active ? 9 : 6.8}
                  fill="url(#nodeGlow)"
                  opacity={active ? 0.95 : 0.36}
                  animate={{ scale: active ? [1, 1.08, 1] : 1 }}
                  transition={{ duration: 2.2, repeat: active ? Infinity : 0 }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
                <foreignObject x={node.x - 12} y={node.y - 8} width="24" height="16">
                  <button
                    type="button"
                    onClick={() => setActiveSlug(node.slug)}
                    className="flex h-full w-full items-center justify-center rounded-full border border-bone/15 bg-abyss/80 px-2 text-center font-mono text-[0.46rem] uppercase tracking-[0.12em] text-bone backdrop-blur transition hover:border-blood/70"
                    aria-pressed={active}
                  >
                    {character.name.split(" ")[0]}
                  </button>
                </foreignObject>
                {focused ? (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="11"
                    fill="none"
                    stroke="rgba(184,155,94,0.82)"
                    strokeWidth="0.4"
                    strokeDasharray="1 2"
                    filter="url(#redGlow)"
                  />
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>

      <aside className="archive-border glass-panel rounded-lg p-5">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.26em] text-blood">
          Active relation
        </p>
        <h3 className="mt-3 font-display text-3xl text-bone">
          {getCharacter(activeSlug).name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-silver/72">
          {getCharacter(activeSlug).summary}
        </p>
        <div className="mt-6 grid gap-3">
          {activeRelationships.map((relationship) => {
            const otherSlug =
              relationship.source === activeSlug
                ? relationship.target
                : relationship.source;
            const other = getCharacter(otherSlug);
            return (
              <Link
                key={`${relationship.source}-${relationship.target}`}
                href={`/characters/${other.slug}`}
                className="rounded-md border border-bone/10 bg-bone/[0.03] p-3 transition hover:border-blood/50 hover:bg-blood/[0.08]"
              >
                <span className="block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-silver/48">
                  {relationship.type} / tension {relationship.tension}%
                </span>
                <span className="mt-1 block font-display text-xl text-bone">
                  {other.name}
                </span>
                <span className="mt-1 block text-sm text-silver/66">
                  {relationship.label}
                </span>
              </Link>
            );
          })}
        </div>
        {!compact ? (
          <p className="mt-6 border-t border-bone/10 pt-4 text-xs leading-6 text-silver/50">
            Lines brighten around the selected subject. Red marks rivalry,
            silver marks obligation, gold marks fragile trust.
          </p>
        ) : null}
      </aside>
    </div>
  );
}
