---
type: method
interface: IModelDocExtension
member: ListExternalFileReferencesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, file-io, ui]
---

# IModelDocExtension.ListExternalFileReferencesCount

Gets the number of external references on this part or assembly.

## Signature

```csharp
System.Int32 ListExternalFileReferencesCount()
```

## Return Value

Number of external references

## Remarks

Call this method before calling IModelDocExtension::IListExternalFileReferences to get the number of external references on the part.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get External References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_VB.htm)
- [Get External References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_VBNET.htm)
- [Get External References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_CSharp.htm)

## See Also

- `IModelDocExtension.IListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.UpdateExternalFileReferences`
- `IModelDoc2.BreakAllExternalReferences`
- `IModelDoc2.IListAuxiliaryExternalFileReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferencesCount`
- `IModelDoc2.LockAllExternalReferences`
