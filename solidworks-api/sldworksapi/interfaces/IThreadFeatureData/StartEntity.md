---
type: property
interface: IThreadFeatureData
member: StartEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.StartEntity

Gets or sets the starting entity for the helix of this thread feature.

## Signature

```csharp
System.Object StartEntity {get; set;}
```

## Return Value

Vertex, edge, plane, or planar surface (see Remarks)

## Remarks

Use IModelDocExtension::SelectByRay with Mark = 2 to select the start entity.

This property is optional, but required if IThreadFeatureData::Edge is not a planar circular edge.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
