---
type: method
interface: IMirrorPatternFeatureData
member: GetMirrorPlaneType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP2
categories: [features]
---

# IMirrorPatternFeatureData.GetMirrorPlaneType

Gets whether the mirror plane is a face or a reference plane.

## Signature

```csharp
System.Int32 GetMirrorPlaneType()
```

## Return Value

Type of object specified as the mirror plane:
- 0 = face
- 1 = plane

## Availability

SOLIDWORKS 2000 SP2, Revision Number 8.2

## Examples

- [Get Mirror Pattern Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Pattern_Feature_Data_Example_CSharp.htm)
- [Get Mirror Pattern Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Pattern_Feature_Data_Example_VBNET.htm)
- [Get Mirror Pattern Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Feature_Data_Example_VB.htm)

## See Also

- `IMirrorPatternFeatureData.Plane`
