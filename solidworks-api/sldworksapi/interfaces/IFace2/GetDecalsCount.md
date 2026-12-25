---
type: method
interface: IFace2
member: GetDecalsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, geometry]
---

# IFace2.GetDecalsCount

Gets the number of decals applied to this face.

## Signature

```csharp
System.Int32 GetDecalsCount()
```

## Return Value

Number of decals applied to this face

## Remarks

Call this method before calling IFace2::IGetAllDecalProperties to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Add Decal (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Decal_Example_CSharp.htm)
- [Add Decal (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Decal_Example_VBNET.htm)
- [Add Decal (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Decal_Example_VB.htm)

## See Also

- `IFace2.GetAllDecalProperties`
- `IFace2.IGetDecalProperties`
