export type CodeReviewBucketId = 'safety' | 'style' | 'quality' | 'health';

export type CodeReviewSeverity = 'pass' | 'info' | 'warn' | 'fail';

export interface CodeReviewFinding {
  bucket: CodeReviewBucketId;
  severity: CodeReviewSeverity;
  rule: string;
  message: string;
  evidence?: string;
  penalty: number;
  earnedPoints?: number;
  maxPoints?: number;
}

export interface CodeReviewScoreBucket {
  id: CodeReviewBucketId;
  label: string;
  score: number;
  findings: CodeReviewFinding[];
}

export interface CodeReviewSlopWarning {
  detected: boolean;
  label: string;
  summary: string;
  triggers: string[];
}

export interface CodeReviewReport {
  scope: 'tree' | 'full';
  evaluatedAt: string;
  scannerVersion?: string;
  branch?: string;
  overallScore?: number;
  slopWarning?: CodeReviewSlopWarning;
  buckets: CodeReviewScoreBucket[];
}

export interface ReviewSignal {
  code: string;
  label: string;
  severity: 'info' | 'warn' | 'danger';
  evidence?: string;
}

export interface ReleaseInfo {
  tagName: string;
  name: string | null;
  publishedAt: string | null;
  url: string;
}

export interface RepoContributor {
  login: string;
  avatarUrl?: string | null;
  contributions: number;
  isBot?: boolean;
}

export interface UpluginMeta {
  modules: Array<{ name: string; type: string }>;
  plugins: string[];
  supportedTargetPlatforms: string[];
  hasPrebuiltBinaries: boolean;
  upluginPath: string;
  engineVersion?: string | null;
}

export interface CatalogResource {
  license: string | null;
  isArchived: boolean;
  isFork: boolean;
  lastPushedAt: string | null;
  defaultBranchCommittedAt?: string | null;
  latestRelease?: ReleaseInfo | null;
  hasBuildCs: boolean;
  upluginMeta: UpluginMeta | null;
  contributors?: RepoContributor[];
  reviewSignals?: ReviewSignal[];
}
