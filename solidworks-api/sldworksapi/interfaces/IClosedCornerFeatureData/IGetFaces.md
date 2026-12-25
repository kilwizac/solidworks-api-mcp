---
type: method
interface: IClosedCornerFeatureData
member: IGetFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
---

# IClosedCornerFeatureData.IGetFaces

Gets the faces for this closed corner feature.

## Signature

```csharp
System.Object IGetFaces()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces that describe the closed corner
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IClosedCornerFeatureData.IGetFacesCount`
- `IClosedCornerFeatureData.ISetFaces`
- `IClosedCornerFeatureData.Faces`
