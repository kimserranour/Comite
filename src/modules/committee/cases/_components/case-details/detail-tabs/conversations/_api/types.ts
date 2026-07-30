/** Author of a committee case comment */
export interface CommitteeCommentAuthor {
  Id: number;
  Name: string;
}

/** Attached document on a comment */
export interface CommitteeCommentDocument {
  CommitteeCaseDocumentId: number;
  FileName: string;
  Extension: string;
  FileSize: number;
  Url: string;
}

/** A single comment on a committee case */
export interface CommitteeCommentResponse {
  CommitteeCaseCommentId: number;
  Comment: string;
  CreatedAt: string;
  Author: CommitteeCommentAuthor;
  Role: string | null;
  Document: CommitteeCommentDocument | null;
}

/** Paginated list response for comments */
export interface CommitteeCommentListResponse {
  Count: number;
  Data: CommitteeCommentResponse[];
}

/** A single comment on a committee case — domain shape */
export interface CommitteeComment {
  committeeCaseCommentId: number;
  comment: string;
  createdAt: string;
  author: { id: number; name: string };
  role: string | null;
  /** Attached document, or null if no document */
  document: {
    committeeCaseDocumentId: number;
    fileName: string;
    extension: string;
    fileSize: number;
    url: string;
  } | null;
}

/** Wrapped list of comments with total count */
export interface CommitteeCommentList {
  comments: CommitteeComment[];
  total: number;
}

/**
 * Legacy type used by MessageCard component.
 * Kept for compatibility with existing UI components.
 */
export interface Message {
  id: string;
  senderName: string;
  senderRole: string;
  timestamp: Date;
  content: string;
  attachment?: {
    name: string;
    size: number;
    type: string;
    url?: string;
  };
}
