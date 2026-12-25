---
type: method
interface: IDomeFeatureData2
member: GetFaceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IDomeFeatureData2.GetFaceCount

Gets the number of planar and non-planar faces of this dome feature.

## Signature

```csharp
System.Int32 GetFaceCount()
```

## Return Value

Number of planar and non-planar faces

## Remarks

Call this method before calling IDomeFeatureData2::IGetFaces.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create and Modify Dome Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_CSharp.htm)
- [Create and Modify Dome Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_VBNET.htm)
- [Create and Modify Dome Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_VB.htm)

## See Also

- `IDomeFeatureData2.ISetFaces`
- `IDomeFeatureData2.Faces`
