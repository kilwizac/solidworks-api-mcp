---
type: method
interface: IPartingLineFeatureData
member: GetEntitiesToSplit
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingLineFeatureData.GetEntitiesToSplit

Gets the entities that are used to split a face.

## Signature

```csharp
System.Object GetEntitiesToSplit(out System.Object TypeArr)
```

## Parameters

- `TypeArr` (System.Object):

  Array of these entities as defined in swSelectType_e:
  - swSelVERTICES
  - swSelSKETCHSEGS

## Return Value

Array of vertices or sketch segments

## Remarks

The resulting edges are added to the parting line feature.

When two vertices are specified, then an edge is created between them for the parting line feature.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingLineFeatureData.GetEntitiesToSplitCount`
- `IPartingLineFeatureData.ISetEntitiesToSplit`
- `IPartingLineFeatureData.SetEntitiesToSplit`
- `IPartingLineFeatureData.SplitFaces`
- `IPartingLineFeatureData.SplitFacesOption`
