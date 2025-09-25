export enum OperationType {
  INSERT = 'INSERT',
  DELETE = 'DELETE'
}

export enum OperationStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  REJECTED = 'REJECTED'
}

// Интерфейс для VectorClock
export interface VectorClock {
  clock: { [key: string]: number }; // Map<String, Long> в Java
}

// Интерфейс для CrdtOperation
export interface CrdtOperation {
  type: OperationType;
  authorId: string;
  sequenceNumber: number; // Long в Java -> number в TypeScript
  vectorClock: VectorClock;
  anchorId: string;
  value: string | null; // Character в Java -> string, может быть null для DELETE
  timestamp: string; // Instant в Java -> string (ISO format)
  // Опционально, если есть статус в операции
  status?: OperationStatus;
}

// Основной DTO для документа
export interface CrdtDocumentDTO {
  id: string;
  title: string;
  content: string;
  versionVector: { [key: string]: number }; // Map<String, Long>
  operations: CrdtOperation[];
}