---
type: method
interface: IHealEdgesFeatureData
member: ISetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IHealEdgesFeatureData.ISetFaces

Gets the faces whose edges were healed.

## Signature

```csharp
void ISetFaces(System.Int32 Count, ref Face2 EntIn)
```

## Parameters

- `Count` (System.Int32): Number of faces whose edges were healed
- `EntIn` (Face2):

  - in-process, unmanaged C++: Pointer to faces whose edges were healed

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IHealEdgesFeatureData.IGetFaces`
- `IHealEdgesFeatureData.Faces`
