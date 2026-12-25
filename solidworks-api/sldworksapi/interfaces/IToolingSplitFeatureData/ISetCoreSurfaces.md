---
type: method
interface: IToolingSplitFeatureData
member: ISetCoreSurfaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IToolingSplitFeatureData.ISetCoreSurfaces

Sets the core surface bodies for this tooling split feature.

## Signature

```csharp
void ISetCoreSurfaces(System.Int32 Count, ref Body2 BodyArr)
```

## Parameters

- `Count` (System.Int32): Number of core surface bodies
- `BodyArr` (Body2):

  - in-process, unmanaged C++: Pointer to an array of core surface bodies

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IToolingSplitFeatureData.GetCoreSurfacesCount`
- `IToolingSplitFeatureData.IGetCoreSurfaces`
- `IToolingSplitFeatureData.CoreSurfaces`
