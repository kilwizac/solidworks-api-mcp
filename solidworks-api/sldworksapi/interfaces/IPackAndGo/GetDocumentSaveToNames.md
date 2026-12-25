---
type: method
interface: IPackAndGo
member: GetDocumentSaveToNames
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [file-io, ui]
---

# IPackAndGo.GetDocumentSaveToNames

Gets the paths and filenames to which to save the model's documents for Pack and Go set by IPackAndGo::SetDocumentSaveToNames.

## Signature

```csharp
System.Boolean GetDocumentSaveToNames(out System.Object PathNameList, out System.Object DocumentStatusList)
```

## Parameters

- `PathNameList` (System.Object): Array of strings containing the path and filenames to which to save the model's documents (see Remarks)
- `DocumentStatusList` (System.Object): Array containing the types of documents as defined in swPackAndGoDocumentStatus_e

## Return Value

True if the paths and filenames of the model's documents are returned, false if not

## Remarks

The order and number of documents must match the order of the array returned by IPackAndGo::GetDocumentNames. If a prefix or suffix is set, then the filenames include it. You can set both a prefix and suffix for the filenames.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Pack and Go an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_CSharp.htm)
- [Pack and Go an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_VBNET.htm)
- [Pack and Go an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_VB.htm)

## See Also

- `IPackAndGo.IGetDocumentSaveToNames`
- `IPackAndGo.ISetDocumentSaveToNames`
