---
type: method
interface: ISldWorks
member: GetBatchUploadedFilesInfo
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP3
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetBatchUploadedFilesInfo

Gets the files uploaded to 3DEXPERIENCE during a batch process.

## Signature

```csharp
System.Boolean GetBatchUploadedFilesInfo(out System.Object ProcessedFileNames, out System.Object NonProcessedFileNames, out System.Object FailedFileNames)
```

## Parameters

- `ProcessedFileNames` (System.Object): Array of processed file names
- `NonProcessedFileNames` (System.Object): Array of unprocessed file names
- `FailedFileNames` (System.Object): Array of file names that failed to upload

## Return Value

True if retrieval successful, false if not

## Remarks

This method is valid only for SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

Before using this method, call ISldWorks::RunBatchSaveProcess.

## Availability

SOLIDWORKS 2022 SP03, Revision Number 30.3
