---
type: method
interface: ISldWorks
member: RunBatchSaveProcess
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP3
categories: [core, documents, file-io, ui]
---

# ISldWorks.RunBatchSaveProcess

Batch saves files to 3DEXPERIENCE.

## Signature

```csharp
System.Boolean RunBatchSaveProcess()
```

## Return Value

True if batch save successful, false if not

## Remarks

This method is valid only for SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

Call this method:
- after loading the files to save using ISldWorks::ShowBatchSaveTo3DExperienceDlg.
- before calling ISldWorks::GetBatchUploadedFilesInfo.

## Availability

SOLIDWORKS 2022 SP03, Revision Number 30.3
