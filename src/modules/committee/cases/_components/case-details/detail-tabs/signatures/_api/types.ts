/**
 * A witness participant in the signing process.
 * Witnesses receive a copy of the signed evidence but do not sign the document.
 * Note: "NonSigner" in the backend maps to "Witness" in the domain.
 */
export interface Witness {
  committeeParticipantId: number;
  name: string;
  email: string;
  type: { id: number; name: "Interno" | "Externo" };
  role: { id: number; name: string };
}

/** A signer participant in a committee case (API response) */
interface SignerResponse {
  CommitteeParticipantId: number;
  Name: string;
  Email: string;
  Type: { Id: number; Name: "Interno" | "Externo" };
  Role: { Id: number; Name: string };
  HasSigned: boolean;
}

/** A non-signer (witness) participant in a committee case (API response) */
interface NonSignerResponse {
  CommitteeParticipantId: number;
  Name: string | null;
  Email: string | null;
  Type: { Id: number; Name: "Interno" | "Externo" };
  Role: { Id: number; Name: string };
  HasSigned: boolean;
}

/** Full signers summary for a committee case (API response) */
export interface CommitteeCaseSignersResponse {
  MustSign: number;
  Signed: number;
  Participants: SignerResponse[];
  NonSigners: NonSignerResponse[];
}

/** A signer participant in a committee case (domain model) */
export interface Signer {
  committeeParticipantId: number;
  name: string;
  email: string;
  type: { id: number; name: "Interno" | "Externo" };
  role: { id: number; name: string };
  hasSigned: boolean;
}

/** Full signers summary for a committee case (domain model) */
export interface CommitteeCaseSigners {
  mustSign: number;
  signed: number;
  participants: Signer[];
  nonSigners: Witness[];
}
