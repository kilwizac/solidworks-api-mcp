---
type: method
interface: IPackAndGo
member: SetSaveToName2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [file-io, ui]
---

# IPackAndGo.SetSaveToName2

Overrides the paths and filenames of the documents set by IPackAndGo::SetDocumentSaveToNames or IPackAndGo::ISetDocumentSaveToNames with the specified path or the path and name of the Zip file.

## Signature

```csharp
System.Boolean SetSaveToName2(System.Boolean Override, System.String SaveToName)
```

## Parameters

- `Override` (System.Boolean): True to override the paths and filenames of the documents set by IPackAndGo::SetDocumentSaveToNames or IPackAndGo::ISetDocumentSaveToNames, false to not
- `SaveToName` (System.String): Path or the path and filename of the Zip file to use to override the paths and filenames of the documents set by IPackAndGo::SetDocumentSaveToNames or IPackAndGo::ISetDocumentSaveToNames

## Return Value

True if the paths and filenames of the documents set by IPackAndGo::SetDocumentSaveToNames or IPackAndGo::ISetDocumentSaveToNames are overridden, false if not

## Remarks

The difference between this method and the now obsolete IPackAndGo::SetSaveToName is that this method supports saving to minimal folders. It saves to any folder structure as defined by IPackAndGo::FolderStructureOption.

## Availability

SOLIDWORKS 2025 SP01, Revision Number 33.1

## Examples

- [Add and Remove Files from Pack and Go (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_VB.htm)
- [Add and Remove Files from Pack and Go (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_VBNET.htm)
- [Add and Remove Files from Pack and Go (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_CSharp.htm)

## See Also

- `IPackAndGo.GetSaveToName`
- `IPackAndGo.FlattenToSingleFolder`
