import { WhyExplanation } from "@typesys/ui";
import type { WhyWhy } from "../generated/contracts.js";

/** Why the signed-in person sees what they see of one object: the runtime's own explanation (ADR-0089), its sources and, for an inspector, the audit log. */
export const Why: WhyWhy = ({ type, id, inspectors }) => <WhyExplanation type={type} id={id} {...(inspectors ? { inspectors } : {})} />;
