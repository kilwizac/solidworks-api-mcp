---
type: method
interface: IExtrudeFeatureData2
member: ISetFeatureScopeBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IExtrudeFeatureData2.ISetFeatureScopeBodies

Sets the solid bodies that the extrude feature affects in the multibody part.

## Signature

```csharp
void ISetFeatureScopeBodies(System.Int32 Count, ref Body2 BodyArr)
```

## Parameters

- `Count` (System.Int32): Number of solid bodies to affect
- `BodyArr` (Body2):

  - in-process, unmanaged C++: Pointer to an array of solid bodies of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IExtrudeFeatureData2.GetFeatureScopeBodiesCount`
- `IExtrudeFeatureData2.IGetFeatureScopeBodies`
- `IExtrudeFeatureData2.AutoSelect`
- `IExtrudeFeatureData2.FeatureScope`
- `IExtrudeFeatureData2.FeatureScopeBodies`
