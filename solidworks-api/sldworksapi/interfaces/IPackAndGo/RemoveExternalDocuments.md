---
type: method
interface: IPackAndGo
member: RemoveExternalDocuments
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IPackAndGo.RemoveExternalDocuments

Removes the specified non-SOLIDWORKS files from Pack and Go.

## Signature

```csharp
System.Boolean RemoveExternalDocuments(System.Object DocumentNames)
```

## Parameters

- `DocumentNames` (System.Object): Array of the paths and filenames of the non-SOLIDWORKS files to remove from Pack and Go

## Return Value

True if all of the specified non-SOLIDWORKS files are removed from Pack and Go, false if not

## Remarks

In C# applications, you must wrap the array of objects for the DocumentNames parameter using the .NET Framework BStrWrapper class.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Add and Remove Files from Pack and Go (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_CSharp.htm)
- [Add and Remove Files from Pack and Go (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_VBNET.htm)
- [Add and Remove Files from Pack and Go (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_VB.htm)

## See Also

- `IPackAndGo.AddExternalDocuments`
- `IPackAndGo.GetDocumentNames`
- `IPackAndGo.GetDocumentNamesCount`
- `IPackAndGo.IGetDocumentNames`
