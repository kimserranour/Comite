/** A document attached to a committee case */
export interface CommitteeDocumentResponse {
  CommitteeCaseDocumentId: number | null;
  DocumentId: number | null;
  FileName: string;
  Extension: string;
  FileSize: number | null;
  UploadDate: string;
  UploadedBy: { Id: number; Name: string } | null;
  Url: string | null;
  /** Document category label */
  Label: "Comité" | "Expediente" | "Información adicional";
  /** Whether this document was attached via a comment */
  ByComment: boolean;
}

/** Paginated list response for committee documents */
export interface CommitteeDocumentListResponse {
  Count: number;
  Data: CommitteeDocumentResponse[];
}

/** A document attached to a committee case — domain shape */
export interface CommitteeDocument {
  committeeCaseDocumentId: number | null;
  documentId: number | null;
  fileName: string;
  extension: string;
  fileSize: number | null;
  uploadDate: string;
  uploadedBy: { id: number; name: string } | null;
  url: string | null;
  /** Document category label */
  label: "Comité" | "Expediente" | "Información adicional";
  /** Whether this document was attached via a comment */
  byComment: boolean;
}

/** Wrapped list of documents with total count */
export interface CommitteeDocumentList {
  documents: CommitteeDocument[];
  total: number;
}
