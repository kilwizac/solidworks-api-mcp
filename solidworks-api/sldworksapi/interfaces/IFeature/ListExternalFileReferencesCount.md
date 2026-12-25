---
type: method
interface: IFeature
member: ListExternalFileReferencesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, file-io]
---

# IFeature.ListExternalFileReferencesCount

Gets the number of external references on the feature in a part or assembly.

## Signature

```csharp
System.Int32 ListExternalFileReferencesCount()
```

## Return Value

Number of external references

## Remarks

Call this method before calling IFeature::IListExternalFileReferences2 to determine the size of the array.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get External References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_CSharp.htm)
- [Get External References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_VBNET.htm)
- [Get External References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_VB.htm)

## See Also

- `IFeature.ListExternalFileReferences2`
- `IComponent2.IListExternalFileReferences2`
- `IComponent2.ListExternalFileReferences2`
- `IComponent2.ListExternalFileReferencesCount`
- `IComponent2.UpdateExternalFileReferences`
- `IModelDocExtension.IListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferencesCount`
- `IModelDocExtension.UpdateExternalFileReferences`
