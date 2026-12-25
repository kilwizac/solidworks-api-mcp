---
type: property
interface: IThreadFeatureData
member: Edge
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features, geometry]
readonly: false
---

# IThreadFeatureData.Edge

Gets or sets the entity where to start the helix of this thread feature.

## Signature

```csharp
Edge Edge {get; set;}
```

## Return Value

Planar circular edge (see Remarks)

## Remarks

Use IModelDocExtension::SelectByRay with Mark = 1 to select the edge.

If this property does not set a planar circular edge, then you must use IThreadFeatureData::StartEntity to specify the start location of this thread's helix.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
