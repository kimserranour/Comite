import type { CommitteeSession } from "../_api/types";
import type { CommitteeCaseListItem } from "../cases/_api/types";
import type { CommitteeParticipantListItem } from "../participants/_api/types";
import { MOCK_COMMITTEE_CASES } from "./cases";
import {
  buildMockComments,
  buildMockDocuments,
  type MockCaseComment,
  type MockCaseDocument,
} from "./case-details";
import { MOCK_COMMITTEE_PARTICIPANTS } from "./participants";
import { MOCK_COMMITTEE_SESSIONS } from "./sessions";

/**
 * Mutable in-memory database backing the demo.
 *
 * Mutations (create session, toggle participant, register a resolution, upload
 * a document...) write here, so changes survive navigation for the lifetime of
 * the browser tab and the UI behaves like it does against a real backend.
 * A full page reload resets everything to the seed data.
 */
class MockDatabase {
  cases: CommitteeCaseListItem[] = MOCK_COMMITTEE_CASES.map((item) => ({
    ...item,
  }));

  sessions: CommitteeSession[] = MOCK_COMMITTEE_SESSIONS.map((item) => ({
    ...item,
  }));

  participants: CommitteeParticipantListItem[] =
    MOCK_COMMITTEE_PARTICIPANTS.map((item) => ({ ...item }));

  /** Per-case resolution comments registered through the dictamen tab. */
  resolutionComments = new Map<number, string>();

  private documentsByCase = new Map<number, MockCaseDocument[]>();
  private commentsByCase = new Map<number, MockCaseComment[]>();

  /** Cases assigned to each session, keyed by session id. */
  sessionCaseIds = new Map<number, number[]>();

  /** Participants assigned to each session, keyed by session id. */
  sessionParticipantIds = new Map<number, number[]>();

  private nextId = 9000;

  generateId(): number {
    this.nextId += 1;
    return this.nextId;
  }

  getCase(caseId: number) {
    return this.cases.find((item) => item.committeeCaseId === caseId);
  }

  getSession(sessionId: number) {
    return this.sessions.find(
      (item) => item.committeeSessionId === sessionId
    );
  }

  getDocuments(caseId: number): MockCaseDocument[] {
    if (!this.documentsByCase.has(caseId)) {
      this.documentsByCase.set(caseId, buildMockDocuments(caseId));
    }
    return this.documentsByCase.get(caseId)!;
  }

  addDocument(caseId: number, document: MockCaseDocument) {
    this.documentsByCase.set(caseId, [document, ...this.getDocuments(caseId)]);
  }

  removeDocument(caseId: number, documentId: number) {
    this.documentsByCase.set(
      caseId,
      this.getDocuments(caseId).filter(
        (document) => document.committeeCaseDocumentId !== documentId
      )
    );
  }

  getComments(caseId: number): MockCaseComment[] {
    if (!this.commentsByCase.has(caseId)) {
      this.commentsByCase.set(caseId, buildMockComments(caseId));
    }
    return this.commentsByCase.get(caseId)!;
  }

  addComment(caseId: number, comment: MockCaseComment) {
    this.commentsByCase.set(caseId, [...this.getComments(caseId), comment]);
  }
}

export const mockDb = new MockDatabase();
