---
type: method
interface: ISldWorks
member: GetOpenedFileInfo
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetOpenedFileInfo

Gets the name of the last model successfully opened by SOLIDWORKS and the options that were in effect when it opened.

## Signature

```csharp
void GetOpenedFileInfo(out System.String FileName, out System.Int32 Options)
```

## Parameters

- `FileName` (System.String): Full path and filename of the last model successfully opened by SOLIDWORKS
- `Options` (System.Int32): Options in effect when FileName opened as defined in swOpenDocOptions_e

## Remarks

This method considers only models opened through the SOLIDWORKS Design user interface. This method does not consider models successfully opened through the API, unless the API opens an assembly. In that case, each assembly component is opened by SOLIDWORKS, and this method determines which of those assembly's components was successfully opened last.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Example on the help page of ISldWorks.GetOpenedFileInfo](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~GetOpenedFileInfo.html)

## See Also

- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.GetOpenFileName`
- `ISldWorks.IGetOpenDocumentByName2`
- `ISldWorks.EnumDocuments2`
