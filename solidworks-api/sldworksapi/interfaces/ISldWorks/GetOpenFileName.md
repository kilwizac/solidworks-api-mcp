---
type: method
interface: ISldWorks
member: GetOpenFileName
returns: System.String
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetOpenFileName

Obsolete. Superseded by ISldWorks::GetOpenFileName2.

## Signature

```csharp
System.String GetOpenFileName(System.String DialogTitle, System.String InitialFileName, System.String FileFilter, out System.Int32 OpenOptions, out System.String ConfigName, out System.String DisplayName)
```

## Parameters

- `DialogTitle` (System.String): Title of the dialog
- `InitialFileName` (System.String): Path and file name of the file to open
- `FileFilter` (System.String): File name extension of the file to open
- `OpenOptions` (System.Int32): Not used
- `ConfigName` (System.String): Name of the configuration
- `DisplayName` (System.String): Recommended file name to use

## Return Value

Path and file name of the file to open

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISldWorks.EnumDocuments2`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.GetOpenedFileInfo`
- `ISldWorks.IGetOpenDocumentByName2`
