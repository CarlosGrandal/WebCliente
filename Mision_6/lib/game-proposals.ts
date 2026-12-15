import { randomUUID } from "node:crypto";
import { getGames } from "@/lib/games";
import { toSlug } from "@/lib/utils";
import type { GameProposal, GameSubmission } from "@/types/game";

type ProposalStore = typeof globalThis & { __miiwiiGameProposals?: GameProposal[] };
const proposalStore = globalThis as ProposalStore;
const proposals = (proposalStore.__miiwiiGameProposals ??= []);

export function addGameProposal(
  input: GameSubmission,
): { ok: true; proposal: GameProposal } | { ok: false } {
  const slug = toSlug(input.title);
  const slugAlreadyUsed =
    getGames().some((game) => game.slug === slug) ||
    proposals.some((proposal) => proposal.slug === slug);

  if (!slug || slugAlreadyUsed) return { ok: false };

  const proposal: GameProposal = {
    ...input,
    id: `proposal-${randomUUID()}`,
    slug,
    releaseYear: Number(input.releaseDate.slice(0, 4)),
    cover: null,
    rating: null,
    ratingType: null,
    featured: false,
    status: "pendiente",
    submittedAt: new Date().toISOString(),
  };

  proposals.push(proposal);
  return { ok: true, proposal };
}
