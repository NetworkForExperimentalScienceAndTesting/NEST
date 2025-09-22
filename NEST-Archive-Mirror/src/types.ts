export type NodeType = 'file' | 'folder';

export interface FileNode {
  name: string;
  type: NodeType;
  path: string;
  children?: FileNode[];
  size?: number;
  modified?: string; // ISO
  hash?: string;
  content?: string; // for files
  generatedSvg?: 'lower_transit_concourse'|'incubation_wing_b2'|'sterilization_corridor_2f';
}

export interface TelemetryEvent {
  ts: string;
  action: string;
  file?: string;
  line?: number;
  checksum?: string;
}

export type TimeMode = 'UTC'|'Australia/Melbourne';
