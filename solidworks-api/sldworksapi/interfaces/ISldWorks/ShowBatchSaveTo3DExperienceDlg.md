---
type: method
interface: ISldWorks
member: ShowBatchSaveTo3DExperienceDlg
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP3
categories: [core, documents, file-io, ui]
---

# ISldWorks.ShowBatchSaveTo3DExperienceDlg

Opens a dialog to save files in the specified folder to 3DEXPERIENCE.

## Signature

```csharp
System.Int32 ShowBatchSaveTo3DExperienceDlg(System.String FolderPath, System.Int32 Options)
```

## Parameters

- `FolderPath` (System.String): Path of files to save
- `Options` (System.Int32): not used

## Return Value

0 if successful, -1 if not

## Remarks

This method is valid only for SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

Call ISldWorks::RunBatchSaveProcess after using this method.

## Availability

SOLIDWORKS 2022 SP03, Revision Number 30.3
