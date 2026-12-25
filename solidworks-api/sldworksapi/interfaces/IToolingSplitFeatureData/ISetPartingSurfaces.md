---
type: method
interface: IToolingSplitFeatureData
member: ISetPartingSurfaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IToolingSplitFeatureData.ISetPartingSurfaces

Sets the parting surface bodies for this tooling split feature.

## Signature

```csharp
void ISetPartingSurfaces(System.Int32 Count, ref Body2 BodyArr)
```

## Parameters

- `Count` (System.Int32): Number of parting surface bodies
- `BodyArr` (Body2):

  - in-process, unmanaged C++: Pointer to an array of parting surface bodies
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IToolingSplitFeatureData.GetPartingSurfacesCount`
- `IToolingSplitFeatureData.IGetPartingSurfaces`
- `IToolingSplitFeatureData.PartingSurfaces`
