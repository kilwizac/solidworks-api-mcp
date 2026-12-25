---
type: method
interface: IFeature
member: IGetAffectedFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IFeature.IGetAffectedFaces

Gets the faces modified by a feature, such as a draft feature.

## Signature

```csharp
Face2 IGetAffectedFaces(ref System.Int32 NCount)
```

## Parameters

- `NCount` (System.Int32): Number of faces modified by a feature

## Return Value

- in-process, unmanaged C++: Pointer to array of faces

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

To determine size the of the array, call IFeature::GetAffectedFaceCount before calling this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IFeature.GetAffectedFaceCount`
- `IFeature.GetAffectedFaces`
