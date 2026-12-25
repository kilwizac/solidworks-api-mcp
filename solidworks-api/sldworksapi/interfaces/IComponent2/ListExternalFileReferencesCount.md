---
type: method
interface: IComponent2
member: ListExternalFileReferencesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies, file-io]
---

# IComponent2.ListExternalFileReferencesCount

Gets the number of external references on the component.

## Signature

```csharp
System.Int32 ListExternalFileReferencesCount()
```

## Return Value

Number of external references

## Remarks

Call this method before calling IComponent2::IListExternalFileReferences2 to get the number of external references of the component.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get External References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_VB.htm)
- [Get External References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_VBNET.htm)
- [Get External References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_CSharp.htm)

## See Also

- `IComponent2.ListExternalFileReferences2`
- `IFeature.IListExternalFileReferences2`
- `IFeature.ListExternalFileReferences2`
- `IFeature.UpdateExternalFileReferences`
- `IComponent2.UpdateExternalFileReferences`
- `IModelDocExtension.IListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.UpdateExternalFileReferences`
