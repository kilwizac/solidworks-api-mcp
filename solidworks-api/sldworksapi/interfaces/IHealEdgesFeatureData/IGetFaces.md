---
type: method
interface: IHealEdgesFeatureData
member: IGetFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IHealEdgesFeatureData.IGetFaces

Gets the faces whose edges to heal.

## Signature

```csharp
Face2 IGetFaces(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of faces whose edges to heal

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces whose edges to heal
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call IHealEdgesFeatureData::GetFacesCount before using this method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IHealEdgesFeatureData.ISetFaces`
- `IHealEdgesFeatureData.Faces`
