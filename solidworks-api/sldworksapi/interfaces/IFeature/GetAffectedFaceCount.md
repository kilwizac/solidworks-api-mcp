---
type: method
interface: IFeature
member: GetAffectedFaceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IFeature.GetAffectedFaceCount

Gets the number of faces modified by a feature, such as a draft feature.

## Signature

```csharp
System.Int32 GetAffectedFaceCount()
```

## Return Value

Number of faces modified by a feature

## Remarks

Call this method before calling IFeature::IGetAffectedFaces.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Faces Affected By Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Faces_Affected_by_Feature_Example_VB.htm)

## See Also

- `IFeature.GetAffectedFaces`
