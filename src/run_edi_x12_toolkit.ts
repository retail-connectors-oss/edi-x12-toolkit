// edi-x12-toolkit: community TypeScript X12 EDI parser fork (OSS-206) -> oss_edi_x12_toolkit_sink
export interface EdiX12ToolkitInput {
  readonly requestId: string;
  readonly payloadHash: string;
}

export function run_edi_x12_toolkit(input: EdiX12ToolkitInput): string {
  const prefix = 'edi-x12-toolkit:oss_edi_x12_toolkit_sink';
  return `${prefix}:${input.requestId}:${input.payloadHash.slice(0, 8)}`;
}
