---
type: method
interface: IMiterFlangeFeatureData
member: ISetEdges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
---

# IMiterFlangeFeatureData.ISetEdges

Sets the edges for this miter flange feature.

## Signature

```csharp
void ISetEdges(System.Int32 EdgeCount, ref System.Object EdgeArray)
```

## Parameters

- `EdgeCount` (System.Int32): Number of edges
- `EdgeArray` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of edges used to define the miter flange feature

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IMiterFlangeFeatureData.IGetEdges`
- `IMiterFlangeFeatureData.IGetEdgesCount`
- `IMiterFlangeFeatureData.Edges`
