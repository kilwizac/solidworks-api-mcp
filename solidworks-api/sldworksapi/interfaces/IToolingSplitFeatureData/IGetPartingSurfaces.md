---
type: method
interface: IToolingSplitFeatureData
member: IGetPartingSurfaces
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IToolingSplitFeatureData.IGetPartingSurfaces

Gets the parting surface bodies in this tooling split feature.

## Signature

```csharp
Body2 IGetPartingSurfaces(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of parting surface bodies

## Return Value

- in-process, unmanaged C++: Pointer to an array of parting surface bodies

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call IToolingSplitFeatureData::GetPartingSurfacesCount before calling this method to get Count.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IToolingSplitFeatureData.ISetPartingSurfaces`
- `IToolingSplitFeatureData.PartingSurfaces`
